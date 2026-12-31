import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Themed';
import { ACCENT } from '@/components/ScreenHeader';

export default function Stepper({
  label,
  value,
  min = 1,
  max = 20,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (n: number) => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.control}>
        <Pressable style={styles.btn} disabled={value <= min} onPress={() => onChange(Math.max(min, value - 1))}>
          <Text style={styles.btnText}>−</Text>
        </Pressable>
        <Text style={styles.value}>{value}</Text>
        <Pressable style={styles.btn} disabled={value >= max} onPress={() => onChange(Math.min(max, value + 1))}>
          <Text style={styles.btnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600' },
  control: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  btn: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: ACCENT, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: ACCENT, fontWeight: '700', fontSize: 16 },
  value: { minWidth: 24, textAlign: 'center', fontWeight: '700', fontSize: 15 },
});
