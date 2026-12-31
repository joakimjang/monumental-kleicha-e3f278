import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import { cartItems, ITINERARY_CATEGORY, cartSelected, setCartSelected } from '@/lib/cart';
import { won } from '@/lib/trip';

// TODO: replace trip.products with real supplier search results (flights,
// rail/bus/metro/rental car, hotels, tours, tickets) from the booking
// partner's API, matched to the saved itinerary.
const categories = [...new Set(cartItems.map((p) => p.category))];

export default function BookingScreen() {
  const [selected, setSelected] = useState(cartSelected);
  const total = cartItems.reduce((sum, p, i) => (selected[i] ? sum + p.price : sum), 0);
  const count = selected.filter(Boolean).length;

  function toggle(i: number) {
    const cat = cartItems[i].category;
    const next = selected.map((v, j) => {
      if (j === i) return cat === ITINERARY_CATEGORY ? true : !v;
      if (cat === ITINERARY_CATEGORY && cartItems[j].category === ITINERARY_CATEGORY) return false;
      return v;
    });
    setSelected(next);
    setCartSelected(next);
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.body}>
        <ScreenHeader
          eyebrow="STEP 5 · BOOKING"
          title="필요한 상품을 골라주세요"
          lede="추천 일정 하나와, 이동수단·호텔·투어/액티비티·입장권을 한 번에 담아 예약할 수 있어요."
        />
        {categories.map((cat) => (
          <View key={cat}>
            <Text style={styles.catLabel}>{cat}</Text>
            {cartItems.map((p, i) =>
              p.category === cat ? (
                <Pressable key={i} style={[styles.card, selected[i] && styles.cardSelected]} onPress={() => toggle(i)}>
                  <Text style={styles.chk}>{selected[i] ? '✓' : ''}</Text>
                  <Text style={styles.icon}>{p.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{p.name}</Text>
                    <Text style={styles.detail}>{p.detail}</Text>
                    <Text style={styles.price}>{won(p.price)}</Text>
                  </View>
                </Pressable>
              ) : null
            )}
          </View>
        ))}
      </ScrollView>
      <View style={styles.cartBar}>
        <View style={styles.cartTotal}>
          <Text>선택한 {count}개 상품</Text>
          <Text style={styles.cartTotalNum}>{won(total)}</Text>
        </View>
        <Pressable
          style={[styles.btn, count === 0 && { opacity: 0.4 }]}
          disabled={count === 0}
          onPress={() => router.push('/payment')}
        >
          <Text style={styles.btnText}>선택한 상품 예약하기 →</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40, paddingBottom: 12 },
  catLabel: { fontSize: 12, fontWeight: '700', opacity: 0.55, textTransform: 'uppercase', marginTop: 18, marginBottom: 8 },
  card: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 14, padding: 13, marginBottom: 9 },
  cardSelected: { borderColor: ACCENT, backgroundColor: 'rgba(14,124,140,0.08)' },
  chk: { width: 16, fontWeight: '700', color: ACCENT },
  icon: { fontSize: 18 },
  name: { fontWeight: '700', fontSize: 14 },
  detail: { fontSize: 12, opacity: 0.65, marginTop: 2 },
  price: { fontSize: 12, color: ACCENT, fontWeight: '700', marginTop: 5 },
  cartBar: { borderTopWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(120,120,128,0.3)', padding: 16 },
  cartTotal: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  cartTotalNum: { fontWeight: '700', fontSize: 16 },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
