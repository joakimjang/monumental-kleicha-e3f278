import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import { intake, updateIntake } from '@/lib/intake';
import { trip, won } from '@/lib/trip';

const transport = trip.products.find((p) => p.category === '항공')!;
const previewItems = trip.products.filter((p) => p.category === '호텔' || p.category === '투어/액티비티' || p.category === '입장권');

export default function ProposalScreen() {
  const [chosen, setChosen] = useState(intake.chosenItineraryId);

  function toBooking() {
    updateIntake({ chosenItineraryId: chosen });
    router.push('/booking');
  }

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader
        eyebrow="STEP 4 · AI JOURNEY"
        title={`${intake.outbound.from} ⇄ ${intake.outbound.to} 추천 여정`}
        lede={`${intake.travelers}명 · ${intake.companion} · 객실 ${intake.rooms}개`}
      />

      <Text style={styles.sectionLabel}>a. 왕복 교통편 추천</Text>
      <View style={styles.card}>
        <Text style={{ fontSize: 20 }}>{transport.icon}</Text>
        <Text style={styles.cardName}>{intake.outbound.from} → {intake.outbound.to} / {intake.inbound.from} → {intake.inbound.to}</Text>
        <Text style={styles.cardDetail}>{transport.detail}</Text>
        <Text style={styles.cardPrice}>{won(transport.price)}</Text>
      </View>

      <Text style={styles.sectionLabel}>b. 추천 일정 — 하나를 골라주세요</Text>
      {trip.itineraryOptions.map((opt) => (
        <Pressable key={opt.id} style={[styles.card, chosen === opt.id && styles.cardSelected]} onPress={() => setChosen(opt.id)}>
          <Text style={styles.cardName}>{chosen === opt.id ? '✓ ' : ''}{opt.title}</Text>
          <Text style={styles.cardDetail}>{opt.blurb}</Text>
          <Text style={styles.cardPrice}>{won(opt.price)}</Text>
        </Pressable>
      ))}

      <Text style={styles.sectionLabel}>c. 호텔 · 현지 투어 미리보기</Text>
      {previewItems.map((p, i) => (
        <View key={i} style={styles.previewRow}>
          <Text style={{ fontSize: 16 }}>{p.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', fontSize: 13.5 }}>{p.name}</Text>
            <Text style={{ fontSize: 12, opacity: 0.65 }}>{p.detail}</Text>
          </View>
          <Text style={{ fontSize: 12, color: ACCENT, fontWeight: '700' }}>{won(p.price)}</Text>
        </View>
      ))}
      <Text style={styles.previewNote}>원하시는 항목은 다음 화면에서 골라 한 번에 예약·결제하실 수 있어요.</Text>

      <View style={styles.row}>
        <Pressable style={[styles.btn, styles.btnGhost]} onPress={() => router.push('/editor')}>
          <Text style={styles.btnGhostText}>조건 다시 수정</Text>
        </Pressable>
        <Pressable style={[styles.btn, { flex: 1 }]} onPress={toBooking}>
          <Text style={styles.btnText}>d. 선택해서 예약하기 →</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, opacity: 0.6, marginBottom: 8, marginTop: 18 },
  card: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 14, padding: 14, marginBottom: 9 },
  cardSelected: { borderColor: ACCENT, backgroundColor: 'rgba(14,124,140,0.08)' },
  cardName: { fontWeight: '700', fontSize: 14, marginTop: 4 },
  cardDetail: { fontSize: 12.5, opacity: 0.7, marginTop: 4, lineHeight: 18 },
  cardPrice: { fontSize: 12, color: ACCENT, fontWeight: '700', marginTop: 6 },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9, borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.25)' },
  previewNote: { fontSize: 12.5, opacity: 0.6, marginTop: 12 },
  row: { flexDirection: 'row', gap: 10, marginTop: 20 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnGhost: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.4)', flex: 1 },
  btnGhostText: { fontWeight: '700', fontSize: 15 },
});
