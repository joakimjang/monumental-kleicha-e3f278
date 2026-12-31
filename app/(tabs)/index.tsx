import { ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader from '@/components/ScreenHeader';
import { trip } from '@/lib/trip';

// TODO: tapping a schedule item should open the detail sheet the web
// prototype has (deep "꼭 해볼 것 / 포토 스팟" info, and the nearby-spot map
// for free-time items) — left out of this first pass of the native screen.
export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="MY JOURNEY" title={`오늘, ${trip.todayLoc}`} lede="일정을 눌러보시면 자세한 안내를 볼 수 있어요." />
      <View style={styles.card}>
        {trip.today.map((item, i) => (
          <View key={i} style={[styles.item, i > 0 && styles.itemBorder]}>
            <Text style={styles.time}>{item.time}</Text>
            <Text style={{ flex: 1 }}>{item.title}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 20 },
  card: { borderWidth: 1, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 16, padding: 16 },
  item: { flexDirection: 'row', gap: 12, paddingVertical: 10 },
  itemBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.25)' },
  time: { width: 50, fontSize: 12.5, fontWeight: '700', opacity: 0.7 },
});
