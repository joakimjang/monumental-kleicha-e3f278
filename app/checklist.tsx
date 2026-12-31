import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT, WARM } from '@/components/ScreenHeader';
import { trip } from '@/lib/trip';

export default function ChecklistScreen() {
  const [done, setDone] = useState(trip.checklist.map(() => false));

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="예약 완료" title="출발 전, 이것만 챙기세요" />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>🗓 D-7 · 출발까지 일주일 남았어요</Text>
      </View>
      {trip.checklist.map((item, i) => (
        <Pressable
          key={i}
          style={styles.row}
          onPress={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
        >
          <Text style={[styles.box, done[i] && styles.boxDone]}>{done[i] ? '✓' : ''}</Text>
          <Text style={styles.icon}>{item.icon}</Text>
          <Text style={[styles.text, done[i] && styles.textDone]}>{item.text}</Text>
        </Pressable>
      ))}
      <Text style={styles.note}>출발 전날과 당일 아침에도 AI 동반자가 다시 한번 알려드려요.</Text>
      <Pressable style={styles.btn} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.btnText}>내 여정으로 이동 →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  badge: { alignSelf: 'flex-start', backgroundColor: 'rgba(232,92,65,0.12)', paddingVertical: 7, paddingHorizontal: 13, borderRadius: 999, marginBottom: 16 },
  badgeText: { color: WARM, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.25)' },
  box: { width: 22, height: 22, borderRadius: 7, borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.4)', textAlign: 'center', lineHeight: 20, overflow: 'hidden' },
  boxDone: { backgroundColor: ACCENT, borderColor: ACCENT, color: '#fff' },
  icon: { fontSize: 16 },
  text: { flex: 1, fontSize: 14 },
  textDone: { textDecorationLine: 'line-through', opacity: 0.5 },
  note: { fontSize: 13, opacity: 0.6, marginTop: 16, marginBottom: 18 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
