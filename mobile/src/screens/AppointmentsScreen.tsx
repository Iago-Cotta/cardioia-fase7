import { View, Text, ScrollView, StyleSheet } from 'react-native';

const appointments = [
  {
    id: 1,
    patient: 'João Silva',
    date: '09/06/2026',
    type: 'Consulta',
    notes: 'Avaliação cardiológica prioritária',
    priority: 'Alta',
  },
  {
    id: 2,
    patient: 'Maria Oliveira',
    date: '10/06/2026',
    type: 'Exame',
    notes: 'Eletrocardiograma de rotina',
    priority: 'Baixa',
  },
  {
    id: 3,
    patient: 'Carlos Souza',
    date: '11/06/2026',
    type: 'Retorno',
    notes: 'Reavaliação de risco cardiovascular',
    priority: 'Moderada',
  },
  {
    id: 4,
    patient: 'Helena Costa',
    date: '12/06/2026',
    type: 'Consulta',
    notes: 'Controle glicêmico e monitoramento cardíaco',
    priority: 'Alta',
  },
];

const priorityColors: Record<string, { bg: string; text: string }> = {
  Alta: { bg: '#7f1d1d', text: '#fecaca' },
  Moderada: { bg: '#78350f', text: '#fde68a' },
  Baixa: { bg: '#064e3b', text: '#6ee7b7' },
};

export default function AppointmentsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Agendamentos</Text>
      {appointments.map((a) => {
        const c = priorityColors[a.priority];
        return (
          <View key={a.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.patient}>{a.patient}</Text>
                <Text style={styles.meta}>{a.type} · {a.date}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: c.bg }]}>
                <Text style={[styles.badgeText, { color: c.text }]}>{a.priority}</Text>
              </View>
            </View>
            <Text style={styles.notes}>{a.notes}</Text>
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
  patient: { color: '#f9fafb', fontSize: 16, fontWeight: '600' },
  meta: { color: '#9ca3af', fontSize: 13, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontWeight: '700', fontSize: 12 },
  notes: { color: '#9ca3af', fontSize: 13, lineHeight: 20 },
});