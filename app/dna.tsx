import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View as RNView } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import { deriveDna, intake } from '@/lib/intake';

const LABELS: [keyof ReturnType<typeof deriveDna>, string][] = [
  ['culture', '문화'],
  ['food', '음식'],
  ['nature', '자연'],
  ['adventure', '모험'],
  ['relaxation', '휴식'],
];

export default function DnaScreen() {
  const dna = deriveDna(intake.styles);
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 2 · TRAVELLER DNA" title="이게 당신의 여행 스타일이에요" lede={`선택하신 "${intake.styles.join(', ')}"를 바탕으로 만들었어요.`} />
      {LABELS.map(([key, label]) => (
        <View key={key} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <RNView style={styles.track}>
            <RNView style={[styles.fill, { width: `${dna[key]}%` }]} />
          </RNView>
          <Text style={styles.value}>{dna[key]}</Text>
        </View>
      ))}
      <Pressable style={styles.btn} onPress={() => router.push('/considerations')}>
        <Text style={styles.btnText}>맞아요, 다음으로 →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  label: { width: 56, fontSize: 13, opacity: 0.7 },
  track: { flex: 1, height: 10, borderRadius: 999, backgroundColor: 'rgba(120,120,128,0.16)', overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: ACCENT, borderRadius: 999 },
  value: { width: 30, textAlign: 'right', fontSize: 12, opacity: 0.7 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 12 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
