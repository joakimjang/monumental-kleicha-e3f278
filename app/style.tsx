import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import Chip from '@/components/Chip';
import { intake, TRAVEL_STYLES, updateIntake } from '@/lib/intake';

export default function StyleScreen() {
  const [styles_, setStyles] = useState<string[]>(intake.styles);

  function toggle(s: string) {
    setStyles((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  }

  function next() {
    updateIntake({ styles: styles_ });
    router.push('/dna');
  }

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 2 · TRAVEL STYLE" title="어떤 여행을 원하세요?" lede="고르신 스타일은 당신의 '여행 DNA'로 저장돼요. 여러 개 고르셔도 돼요." />
      <View style={styles.chipRow}>
        {TRAVEL_STYLES.map((s) => (
          <Chip key={s} label={s} selected={styles_.includes(s)} onPress={() => toggle(s)} />
        ))}
      </View>
      <Pressable style={[styles.btn, styles_.length === 0 && { opacity: 0.4 }]} disabled={styles_.length === 0} onPress={next}>
        <Text style={styles.btnText}>다음: 여행 DNA 확인하기 →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
