import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT, WARM } from '@/components/ScreenHeader';
import { trip } from '@/lib/trip';

// TODO: SHOW should call a real vision model on a captured photo, ASK should
// use real speech-to-text + translation, and the embassy/insurance/agency
// contacts in SOS should trigger a real call or message, not a label swap.
export default function CompanionScreen() {
  const [showOpen, setShowOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [sosType, setSosType] = useState<string | null>(null);
  const [sosContact, setSosContact] = useState<string | null>(null);

  const contacts = [...trip.sos.contacts, { icon: '🏛', label: trip.embassy.name, sub: '현지 대사관·총영사관 · 영사콜센터 연결' }];

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="AI COMPANION" title="무엇을 도와드릴까요?" />

      <View style={styles.card}>
        <Text style={{ fontSize: 24 }}>{trip.morning.weather.icon}</Text>
        <Text style={styles.greet}>{trip.morning.greeting}</Text>
        <Text style={styles.sub}>{trip.morning.weather.temp} · {trip.morning.weather.desc}</Text>
        <Text style={styles.walk}>🚶 {trip.morning.walk}</Text>
        {trip.morning.tips.map((t, i) => (
          <View key={i} style={styles.tipRow}>
            <Text>{t.icon}</Text>
            <Text style={{ flex: 1, fontSize: 13 }}>{t.text}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.h3}>🧑‍🏫 도슨트 모드 · 이동 중 안내</Text>
        <Text style={styles.desc}>{trip.docent.routeName}. 이동하는 동안 지나는 장소를 선제적으로 설명해 드려요.</Text>
        <Pressable style={styles.btnGhost} onPress={() => router.push('/docent')}>
          <Text style={{ fontWeight: '700' }}>🚐 도슨트 모드 시작</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.h3}>👁 SHOW · 보여주기</Text>
        <Text style={styles.desc}>메뉴판이나 간판을 찍으면 무엇인지 설명해 드려요.</Text>
        <Pressable style={styles.btnGhost} onPress={() => setShowOpen(true)}>
          <Text style={{ fontWeight: '700' }}>📷 사진 찍기 (시뮬레이션)</Text>
        </Pressable>
        {showOpen && (
          <View style={styles.result}>
            <Text style={{ fontWeight: '700' }}>{trip.show.dish}</Text>
            <Text style={{ marginTop: 4 }}>{trip.show.explanation}</Text>
            <Text style={{ marginTop: 8, fontWeight: '700' }}>{trip.show.phraseTr}</Text>
            <Text style={{ fontSize: 12, opacity: 0.6 }}>{trip.show.phraseKo}</Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.h3}>🎙 ASK · 물어보기</Text>
        <Text style={styles.desc}>&quot;{trip.ask.heard}&quot; 라고 물어보면, 상황을 통역해 드려요.</Text>
        <Pressable style={styles.btnGhost} onPress={() => setAskOpen(true)}>
          <Text style={{ fontWeight: '700' }}>🎙 질문하기 (시뮬레이션)</Text>
        </Pressable>
        {askOpen && (
          <View style={styles.result}>
            <Text>{trip.ask.overheard}</Text>
            <Text style={{ marginTop: 8, fontWeight: '700' }}>{trip.ask.phraseTr}</Text>
            <Text style={{ fontSize: 12, opacity: 0.6 }}>{trip.ask.phraseKo}</Text>
          </View>
        )}
      </View>

      <View style={[styles.card, styles.cardEmergency]}>
        <Text style={styles.h3}>🚨 HELP · 긴급 도움</Text>
        <Text style={styles.desc}>상황을 고르면 현지어 도움 요청 메시지를 만들어 드려요. 대사관 연락이나 긴급연락망 전송도 바로 할 수 있어요.</Text>
        <View style={styles.chipRow}>
          {trip.sos.types.map((t) => (
            <Pressable key={t} style={[styles.chip, sosType === t && styles.chipSelected]} onPress={() => setSosType(t)}>
              <Text style={sosType === t ? { color: WARM, fontWeight: '700' } : undefined}>{t}</Text>
            </Pressable>
          ))}
        </View>
        {sosType && (
          <View style={styles.sosMessage}>
            <Text style={{ fontWeight: '700', color: WARM }}>{trip.sos.tr}</Text>
            <Text style={{ marginTop: 4 }}>{trip.sos.ko}</Text>
          </View>
        )}
        {contacts.map((c, i) => (
          <Pressable key={i} style={styles.contactBtn} onPress={() => setSosContact(c.label === sosContact ? null : c.label)}>
            <Text style={{ fontSize: 17 }}>{c.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 13.5 }}>{c.label}</Text>
              <Text style={{ fontSize: 12, opacity: 0.6 }}>{c.sub}</Text>
            </View>
            <Text style={{ color: ACCENT, fontWeight: '700', fontSize: 12 }}>연결 →</Text>
          </Pressable>
        ))}
        {sosContact === trip.embassy.name && (
          <View style={styles.result}>
            <Text>📞 {trip.embassy.local}</Text>
            <Text>☎ {trip.embassy.hotline}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 20, gap: 14 },
  card: { borderWidth: 1, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 16, padding: 16 },
  cardEmergency: { borderColor: 'rgba(232,92,65,0.4)' },
  greet: { fontWeight: '700', fontSize: 15, marginTop: 6 },
  sub: { fontSize: 12.5, opacity: 0.7, marginTop: 4 },
  walk: { fontSize: 13, marginTop: 10, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.25)' },
  tipRow: { flexDirection: 'row', gap: 8, marginTop: 8, backgroundColor: 'rgba(120,120,128,0.08)', borderRadius: 10, padding: 9 },
  h3: { fontWeight: '700', fontSize: 15, marginBottom: 4 },
  desc: { fontSize: 13, opacity: 0.7, marginBottom: 12 },
  btnGhost: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.4)', borderRadius: 10, padding: 10, alignItems: 'center' },
  result: { backgroundColor: 'rgba(120,120,128,0.1)', borderRadius: 10, padding: 12, marginTop: 10 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  chip: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 999, paddingVertical: 7, paddingHorizontal: 12 },
  chipSelected: { borderColor: WARM, backgroundColor: 'rgba(232,92,65,0.1)' },
  sosMessage: { backgroundColor: 'rgba(232,92,65,0.1)', borderWidth: 1.5, borderColor: WARM, borderRadius: 10, padding: 13, marginBottom: 10 },
  contactBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 10, padding: 11, marginTop: 8 },
});
