import { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { buscarDashboard, simularLeitura, type DadosCardiacos } from '../services/cardioApi';
import { useAuth } from '../contexts/AuthContext';

function RiskBadge({ risco }: { risco: string }) {
  const colors: Record<string, { bg: string; text: string }> = {
    Alto: { bg: '#7f1d1d', text: '#fecaca' },
    Moderado: { bg: '#78350f', text: '#fde68a' },
    Baixo: { bg: '#064e3b', text: '#6ee7b7' },
  };
  const c = colors[risco] ?? colors['Baixo'];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.badgeText, { color: c.text }]}>{risco}</Text>
    </View>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const [dados, setDados] = useState<DadosCardiacos | null>(null);
  const [erro, setErro] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [simulando, setSimulando] = useState(false);

  const carregar = useCallback(async () => {
    try {
      const resultado = await buscarDashboard();
      setDados(resultado);
      setErro('');
    } catch {
      setErro('Não foi possível conectar ao backend CardioIA.');
    }
  }, []);

  useEffect(() => {
    carregar();
    const intervalo = setInterval(carregar, 5000);
    return () => clearInterval(intervalo);
  }, [carregar]);

  async function handleSimular() {
    setSimulando(true);
    try {
      const resultado = await simularLeitura();
      setDados(resultado);
      setErro('');
    } catch {
      setErro('Erro ao simular nova leitura.');
    } finally {
      setSimulando(false);
    }
  }

  async function onRefresh() {
    setRefreshing(true);
    await carregar();
    setRefreshing(false);
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#22d3ee" />
      }
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>CardioIA</Text>
          <Text style={styles.headerSub}>Olá, {user?.name}</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {erro ? (
        <View style={styles.card}>
          <Text style={styles.errorText}>{erro}</Text>
        </View>
      ) : !dados ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color="#22d3ee" size="large" />
          <Text style={styles.loadingText}>Carregando dados cardíacos...</Text>
        </View>
      ) : (
        <>
          <View style={styles.patientHeader}>
            <Text style={styles.patientName}>{dados.paciente}</Text>
            <RiskBadge risco={dados.risco} />
          </View>

          <View style={styles.grid}>
            <MetricCard label="Batimentos" value={`${dados.batimentos} bpm`} />
            <MetricCard label="Temperatura" value={`${dados.temperatura} ºC`} />
            <MetricCard label="SpO₂" value={`${dados.spo2}%`} />
            <MetricCard label="Pressão" value={`${dados.pressao_sistolica}/${dados.pressao_diastolica}`} />
            <MetricCard label="Score de Risco" value={`${dados.score}/100`} />
            <MetricCard label="Classificação" value={dados.risco} />
          </View>

          <View style={styles.recomendacao}>
            <Text style={styles.recomendacaoTitle}>Recomendação da CardioIA</Text>
            <Text style={styles.recomendacaoText}>{dados.recomendacao}</Text>
            <Text style={styles.timestamp}>
              Atualizado em: {new Date(dados.timestamp).toLocaleString('pt-BR')}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.simButton, simulando && styles.buttonDisabled]}
            onPress={handleSimular}
            disabled={simulando}
          >
            <Text style={styles.simButtonText}>
              {simulando ? 'Simulando...' : '⚡ Simular Nova Leitura'}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1023', padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: { color: '#22d3ee', fontSize: 22, fontWeight: '700' },
  headerSub: { color: '#9ca3af', fontSize: 13, marginTop: 2 },
  logoutBtn: {
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  logoutText: { color: '#e5e7eb', fontSize: 13 },
  loadingContainer: { alignItems: 'center', marginTop: 60, gap: 16 },
  loadingText: { color: '#9ca3af', marginTop: 12 },
  errorText: { color: '#f87171', textAlign: 'center' },
  patientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  patientName: { color: '#f9fafb', fontSize: 18, fontWeight: '600' },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { fontWeight: '700', fontSize: 12 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 16,
    padding: 16,
    flex: 1,
    minWidth: '45%',
  },
  cardLabel: { color: '#9ca3af', fontSize: 12, marginBottom: 6 },
  cardValue: { color: '#f9fafb', fontSize: 22, fontWeight: '700' },
  recomendacao: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  recomendacaoTitle: {
    color: '#22d3ee',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 8,
  },
  recomendacaoText: { color: '#e5e7eb', lineHeight: 22 },
  timestamp: { color: '#4b5563', fontSize: 11, marginTop: 10 },
  simButton: {
    backgroundColor: '#34d399',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 32,
  },
  simButtonText: { color: '#0b1023', fontWeight: '700', fontSize: 15 },
  buttonDisabled: { opacity: 0.6 },
});