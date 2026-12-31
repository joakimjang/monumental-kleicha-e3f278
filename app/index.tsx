import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';
import Chip from '@/components/Chip';
import Stepper from '@/components/Stepper';
import { Companion, intake, TripLeg, updateIntake } from '@/lib/intake';

const COMPANIONS: Companion[] = ['부부/연인', '친구', '동료', '가족'];

function LegForm({ label, leg, onChange }: { label: string; leg: TripLeg; onChange: (leg: TripLeg) => void }) {
  return (
    <View style={styles.legCard}>
      <Text style={styles.legLabel}>{label}</Text>
      <View style={styles.legRow}>
        <TextInput style={[styles.input, { flex: 1 }]} value={leg.from} onChangeText={(from) => onChange({ ...leg, from })} placeholder="출발지" placeholderTextColor="#8886" />
        <Text style={{ marginHorizontal: 8 }}>→</Text>
        <TextInput style={[styles.input, { flex: 1 }]} value={leg.to} onChangeText={(to) => onChange({ ...leg, to })} placeholder="도착지" placeholderTextColor="#8886" />
      </View>
      <View style={styles.legRow}>
        <TextInput style={[styles.input, { flex: 1 }]} value={leg.date} onChangeText={(date) => onChange({ ...leg, date })} placeholder="YYYY-MM-DD" placeholderTextColor="#8886" />
        {(['AM', 'PM'] as const).map((ampm) => (
          <Pressable key={ampm} style={[styles.ampm, leg.ampm === ampm && styles.ampmSelected]} onPress={() => onChange({ ...leg, ampm })}>
            <Text style={leg.ampm === ampm ? { color: '#fff', fontWeight: '700' } : undefined}>{ampm === 'AM' ? '오전' : '오후'}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function TripBasicsScreen() {
  const [travelers, setTravelers] = useState(intake.travelers);
  const [rooms, setRooms] = useState(intake.rooms);
  const [companion, setCompanion] = useState<Companion>(intake.companion);
  const [outbound, setOutbound] = useState(intake.outbound);
  const [inbound, setInbound] = useState(intake.inbound);

  function next() {
    updateIntake({ travelers, rooms, companion, outbound, inbound });
    router.push('/style');
  }

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 1 · TRIP BASICS" title="여행 일정을 알려주세요" />

      <Stepper label="여행자 수" value={travelers} onChange={setTravelers} />
      <Stepper label="필요 객실 수" value={rooms} onChange={setRooms} />

      <Text style={styles.sectionLabel}>동반자와의 관계</Text>
      <View style={styles.chipRow}>
        {COMPANIONS.map((c) => (
          <Chip key={c} label={c} selected={companion === c} onPress={() => setCompanion(c)} />
        ))}
      </View>

      <LegForm label="가는 편" leg={outbound} onChange={setOutbound} />
      <LegForm label="오는 편" leg={inbound} onChange={setInbound} />

      <Pressable style={styles.btn} onPress={next}>
        <Text style={styles.btnText}>다음: 여행 스타일 고르기 →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, opacity: 0.6, marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  legCard: { borderWidth: 1, borderColor: 'rgba(120,120,128,0.25)', borderRadius: 14, padding: 14, marginBottom: 14 },
  legLabel: { fontWeight: '700', fontSize: 13, marginBottom: 10 },
  legRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  input: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10 },
  ampm: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginLeft: 8 },
  ampmSelected: { backgroundColor: ACCENT, borderColor: ACCENT },
  btn: { backgroundColor: ACCENT, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
