import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT, WARM } from '@/components/ScreenHeader';
import { trip } from '@/lib/trip';

// TODO: in the real app this screen is driven by the device's live location
// against the planned route, not a manual "다음 스팟으로 이동" button, and
// narration should be real TTS synced to GPS proximity, not a static string.
export default function DocentScreen() {
  const [idx, setIdx] = useState(0);
  const spots = trip.docent.spots;
  const spot = spots[idx];
  const last = idx === spots.length - 1;

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="DOCENT MODE" title={trip.docent.routeName} />
      <View style={styles.stage}>
        <Text style={{ fontSize: 30 }}>🚐</Text>
        <View style={styles.progressRow}>
          {spots.map((_, i) => (
            <View key={i} style={[styles.dot, i < idx && styles.dotDone, i === idx && styles.dotActive]} />
          ))}
        </View>
        <Text style={styles.stageNote}>
          이동 중 지나는 장소를 순서대로 안내해 드려요. 실제 서비스에서는 GPS 위치에 따라 자동으로 재생됩니다.
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={{ fontSize: 24 }}>{spot.icon}</Text>
        <Text style={styles.name}>{spot.name}</Text>
        <Text style={styles.teaser}>📍 {spot.teaser}</Text>
        <Text style={styles.narration}>{spot.detail}</Text>
        <View style={styles.tip}>
          <Text style={styles.tipLabel}>💡 지금 보면 좋은 것</Text>
          <Text>{spot.tip}</Text>
        </View>
      </View>
      {last ? (
        <Pressable style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>도슨트 모드 종료</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.btn} onPress={() => setIdx((i) => i + 1)}>
          <Text style={styles.btnText}>다음 스팟으로 이동 →</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  stage: { backgroundColor: 'rgba(14,124,140,0.1)', borderRadius: 16, padding: 18, alignItems: 'center', marginBottom: 16 },
  progressRow: { flexDirection: 'row', gap: 5, marginVertical: 10 },
  dot: { width: 22, height: 5, borderRadius: 3, backgroundColor: 'rgba(120,120,128,0.25)' },
  dotDone: { backgroundColor: ACCENT },
  dotActive: { backgroundColor: WARM },
  stageNote: { fontSize: 13, opacity: 0.7, textAlign: 'center', lineHeight: 18 },
  card: { borderWidth: 1, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 16, padding: 16, marginBottom: 16 },
  name: { fontSize: 17, fontWeight: '700', marginTop: 4 },
  teaser: { fontSize: 12, color: ACCENT, fontWeight: '700', marginTop: 2 },
  narration: { fontSize: 14, lineHeight: 22, marginTop: 10 },
  tip: { backgroundColor: 'rgba(120,120,128,0.1)', borderRadius: 10, padding: 11, marginTop: 12 },
  tipLabel: { fontSize: 11, opacity: 0.6, marginBottom: 4 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
