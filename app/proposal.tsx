import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import { trip } from '@/lib/trip';

const STOPS: [string, number][] = [
  ['Istanbul', trip.nights.istanbul1],
  ['Cappadocia', trip.nights.cappadocia],
  ['Antalya', trip.nights.antalya],
  ['Istanbul', trip.nights.istanbul2],
];

export default function ProposalScreen() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 3 · AI JOURNEY" title={`당신의 ${trip.destination} 여정`} />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{trip.matchScore}% Journey Match</Text>
      </View>
      {STOPS.map(([city, nights], i) => (
        <View key={i} style={styles.stop}>
          <View style={styles.dot} />
          <View style={{ flex: 1 }}>
            <Text style={styles.city}>{city}</Text>
            <Text style={styles.nights}>{nights}박</Text>
          </View>
        </View>
      ))}
      <Text style={styles.why}>{trip.why}</Text>
      <Text style={styles.sectionLabel}>일정 하나하나, 이런 이유로 넣었어요</Text>
      {trip.dnaMatch.map((d, i) => (
        <View key={i} style={styles.dnaRow}>
          <Text style={styles.dnaIcon}>{d.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.dnaTrait}>{d.trait} <Text style={{ color: ACCENT }}>{d.score}</Text></Text>
            <Text style={styles.dnaText}>{d.text}</Text>
          </View>
        </View>
      ))}
      <View style={styles.row}>
        <Pressable style={[styles.btn, styles.btnGhost]} onPress={() => router.push('/editor')}>
          <Text style={styles.btnGhostText}>수정하고 싶어요</Text>
        </Pressable>
        <Pressable style={[styles.btn, { flex: 1 }]} onPress={() => router.push('/booking')}>
          <Text style={styles.btnText}>이대로 좋아요 →</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  badge: { alignSelf: 'flex-start', backgroundColor: 'rgba(14,124,140,0.14)', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, marginBottom: 16 },
  badgeText: { color: ACCENT, fontWeight: '700' },
  stop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: ACCENT },
  city: { fontSize: 15, fontWeight: '700' },
  nights: { fontSize: 12, color: ACCENT, fontWeight: '700' },
  why: { fontSize: 14, opacity: 0.75, lineHeight: 20, marginVertical: 14 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, opacity: 0.6, marginBottom: 8 },
  dnaRow: { flexDirection: 'row', gap: 10, paddingVertical: 10, borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.25)' },
  dnaIcon: { fontSize: 18 },
  dnaTrait: { fontWeight: '700', marginBottom: 2 },
  dnaText: { fontSize: 13, opacity: 0.7, lineHeight: 18 },
  row: { flexDirection: 'row', gap: 10, marginTop: 18 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnGhost: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.4)', flex: 1 },
  btnGhostText: { fontWeight: '700', fontSize: 15 },
});
