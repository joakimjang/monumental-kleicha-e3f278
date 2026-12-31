import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import { cartItems, cartSelected } from '@/lib/cart';
import { won } from '@/lib/trip';

// TODO: wire to a real payment provider (e.g. the booking partner's checkout
// or a PG) — this screen takes no real card input and charges nothing.
export default function PaymentScreen() {
  const selected = cartItems.filter((_, i) => cartSelected[i]);
  const total = selected.reduce((s, p) => s + p.price, 0);

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader
        eyebrow="STEP 6 · PAYMENT"
        title="결제 정보를 입력해 주세요"
        lede="실제 공급사 연동 시 각 상품의 결제가 분리되거나 통합될 수 있습니다."
      />
      <View style={styles.summary}>
        {selected.map((p, i) => (
          <View key={i} style={styles.summaryRow}>
            <Text style={{ flex: 1 }}>{p.name}</Text>
            <Text>{won(p.price)}</Text>
          </View>
        ))}
        <View style={[styles.summaryRow, styles.summaryTotal]}>
          <Text style={{ fontWeight: '700', flex: 1 }}>총 결제 금액</Text>
          <Text style={{ fontWeight: '700' }}>{won(total)}</Text>
        </View>
      </View>
      <Text style={styles.label}>카드 번호</Text>
      <TextInput style={styles.input} value="4242 4242 4242 4242" editable={false} />
      <Text style={styles.note}>* 프로토타입 화면으로 실제 결제는 이루어지지 않습니다.</Text>
      <Pressable style={styles.btn} onPress={() => router.push('/checklist')}>
        <Text style={styles.btnText}>{won(total)} 결제하기</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  summary: { backgroundColor: 'rgba(120,120,128,0.08)', borderRadius: 14, padding: 14, marginBottom: 18 },
  summaryRow: { flexDirection: 'row', paddingVertical: 4 },
  summaryTotal: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.3)', marginTop: 6, paddingTop: 10 },
  label: { fontSize: 12, fontWeight: '700', opacity: 0.6, marginBottom: 6 },
  input: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 10, padding: 12, marginBottom: 14 },
  note: { fontSize: 13, opacity: 0.6, marginBottom: 18 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
