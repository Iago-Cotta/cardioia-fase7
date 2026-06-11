import { View, Text, ScrollView, StyleSheet } from 'react-native';

const patients = [
  { id: 1, name: 'João Silva', age: 72, risk: 'Alto', profile: 'Paciente idoso com múltiplas comorbidades.' },
  { id: 2, name: 'Maria Oliveira', age: 54, risk: 'Baixo', profile: 'Paciente em acompanhamento preventivo.' },
  { id: 3, name: 'Carlos Souza', age: 68, risk: 'Moderado', profile: 'Histórico de hipertensão e taquicardia.' },
  { id: 4, name: 'Helena Costa', age: 61, risk: 'Alto', profile: 'Diabetes e necessidade de monitoramento frequente.' },
];

const riskColors: Record<string, { bg: string; text: string }> = {
  Alto: { bg: '#7f1d1d', text: '#fecaca' },
  Moderado: { bg: '#78350f', text: '#fde68a' },
  Baixo: { bg: '#064e3b', text: '#6ee7b7' },
};

export default function PatientsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pacientes Monitorados</Text>
      {patients.map((p) => {
        const c = riskColors[p.risk];
        return (
          <View key={p.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.age}>{p.age} anos</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: c.bg }]}>
                <Text style={[styles.badgeText, { color: c.text }]}>{p.risk}</Text>
              </View>
            </View>
            <Text style={styles.profile}>{p.profile}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1023', padding: 16 },
  title: { color: '#22d3ee', fontSize: 20, fontWeight: '700', marginBottom: 16 },
  card: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  name: { color: '#f9fafb', fontSize: 16, fontWeight: '600' },
  age: { color: '#9ca3af', fontSize: 13, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontWeight: '700', fontSize: 12 },
  profile: { color: '#9ca3af', fontSize: 13, lineHeight: 20 },
});