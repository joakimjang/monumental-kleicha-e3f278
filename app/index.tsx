import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';

// TODO: replace with the real Trip Interview — a chat flow that collects
// destination, companions, dates and priorities, instead of this canned Q&A.
const QA: [string, string][] = [
  ['어디로 여행하고 싶으세요?', '튀르키예요.'],
  ['누구와 여행하세요?', '배우자와 둘이 가요.'],
  ['언제, 얼마나 가세요?', '2026년 10월, 9박 10일이요.'],
  ['무엇이 가장 중요하세요?', '역사, 음식, 그리고 좀 쉬어가는 시간이요.'],
];

export default function InterviewScreen() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 1 · TRIP INTERVIEW" title="여행 조건을 파악했어요" />
      {QA.map(([q, a], i) => (
        <View key={i} style={styles.pair}>
          <View style={[styles.bubble, styles.bubbleAi]}>
            <Text>{q}</Text>
          </View>
          <View style={[styles.bubble, styles.bubbleUser]}>
            <Text style={{ color: '#fff' }}>{a}</Text>
          </View>
        </View>
      ))}
      <Pressable style={styles.btn} onPress={() => router.push('/dna')}>
        <Text style={styles.btnText}>내 여행 스타일 확인하기 →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  pair: { marginBottom: 12, gap: 6 },
  bubble: { padding: 12, borderRadius: 14, maxWidth: '85%' },
  bubbleAi: { backgroundColor: 'rgba(120,120,128,0.12)', alignSelf: 'flex-start' },
  bubbleUser: { backgroundColor: ACCENT, alignSelf: 'flex-end' },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 12 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
