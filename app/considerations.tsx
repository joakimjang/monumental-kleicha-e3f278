import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import Chip from '@/components/Chip';
import { DIETARY_OPTIONS, intake, MOBILITY_OPTIONS, updateIntake } from '@/lib/intake';

function toggleIn(list: string[], item: string) {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export default function ConsiderationsScreen() {
  const [dietary, setDietary] = useState<string[]>(intake.dietary);
  const [mobility, setMobility] = useState<string[]>(intake.mobility);
  const [notes, setNotes] = useState(intake.notes);

  function next() {
    updateIntake({ dietary, mobility, notes });
    router.push('/proposal');
  }

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 3 · SPECIAL CONSIDERATIONS" title="특별히 고려할 점이 있으신가요?" lede="해당하는 항목을 모두 골라주세요. 없으면 바로 넘어가셔도 돼요." />

      <Text style={styles.sectionLabel}>음식 관련</Text>
      <View style={styles.chipRow}>
        {DIETARY_OPTIONS.map((d) => (
          <Chip key={d} label={d} selected={dietary.includes(d)} onPress={() => setDietary((p) => toggleIn(p, d))} />
        ))}
      </View>

      <Text style={styles.sectionLabel}>이동·신체 관련</Text>
      <View style={styles.chipRow}>
        {MOBILITY_OPTIONS.map((m) => (
          <Chip key={m} label={m} selected={mobility.includes(m)} onPress={() => setMobility((p) => toggleIn(p, m))} />
        ))}
      </View>

      <Text style={styles.sectionLabel}>직접 입력 (알레르기 품목, 기타 배려 사항 등)</Text>
      <TextInput
        style={styles.textarea}
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={4}
        placeholder="예: 땅콩 알레르기가 있어요. 계단이 많은 곳은 피해주세요."
        placeholderTextColor="#8886"
      />

      <Pressable style={styles.btn} onPress={next}>
        <Text style={styles.btnText}>추천 일정 보기 →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, opacity: 0.6, marginBottom: 8, marginTop: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  textarea: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 12, padding: 12, minHeight: 90, textAlignVertical: 'top', marginBottom: 20 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
