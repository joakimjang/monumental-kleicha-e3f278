import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

export const ACCENT = '#0E7C8C';
export const WARM = '#E85C41';

export default function ScreenHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <View style={styles.wrap}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {lede ? <Text style={styles.lede}>{lede}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 18 },
  eyebrow: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: ACCENT, marginBottom: 6 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  lede: { fontSize: 14, opacity: 0.7, lineHeight: 20 },
});
