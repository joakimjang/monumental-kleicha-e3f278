import { Pressable, StyleSheet } from 'react-native';
import { Text } from '@/components/Themed';
import { ACCENT } from '@/components/ScreenHeader';

export default function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.chip, selected && styles.chipSelected]} onPress={onPress}>
      <Text style={selected ? styles.textSelected : undefined}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 999, paddingVertical: 9, paddingHorizontal: 14, marginRight: 8, marginBottom: 8 },
  chipSelected: { borderColor: ACCENT, backgroundColor: 'rgba(14,124,140,0.12)' },
  textSelected: { color: ACCENT, fontWeight: '700' },
});
