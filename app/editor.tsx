import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Text, View } from '@/components/Themed';
import ScreenHeader, { ACCENT } from '@/components/ScreenHeader';

// TODO: replace this canned diff with a real natural-language edit call that
// re-plans the itinerary and returns an actual before/after diff.
const SUGGESTION = '카파도키아 하루 더 넣어줘';

export default function EditorScreen() {
  const [input, setInput] = useState('');
  const [log, setLog] = useState<{ from: 'me' | 'ai'; text: string }[]>([]);

  function submit(text: string) {
    if (!text.trim()) return;
    const matched = text.includes('카파도키아');
    setLog((l) => [
      ...l,
      { from: 'me', text },
      {
        from: 'ai',
        text: matched
          ? '변경했습니다 — Cappadocia +1박, Antalya -1박, 예상 비용 +₩120,000'
          : `그 부분은 조금 더 확인이 필요해요. 이렇게 말씀해 보시겠어요? "${SUGGESTION}"`,
      },
    ]);
    setInput('');
  }

  return (
    <ScrollView contentContainerStyle={styles.body}>
      <ScreenHeader eyebrow="STEP 4 · JOURNEY EDITOR" title="무엇을 바꿔드릴까요?" lede={`자연어로 말씀해 주세요. 예: "${SUGGESTION}"`} />
      {log.map((m, i) => (
        <View key={i} style={[styles.bubble, m.from === 'me' ? styles.bubbleUser : styles.bubbleAi]}>
          <Text style={m.from === 'me' ? { color: '#fff' } : undefined}>{m.text}</Text>
        </View>
      ))}
      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder={`예: "${SUGGESTION}"`}
          placeholderTextColor="#8886"
        />
        <Pressable style={styles.send} onPress={() => submit(input)}>
          <Text style={{ color: '#fff' }}>➤</Text>
        </Pressable>
      </View>
      <Pressable style={[styles.btn, styles.btnGhost]} onPress={() => router.push('/proposal')}>
        <Text style={{ fontWeight: '700' }}>여정으로 돌아가기</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: { padding: 20, paddingTop: 40 },
  bubble: { padding: 12, borderRadius: 14, maxWidth: '85%', marginBottom: 10 },
  bubbleAi: { backgroundColor: 'rgba(120,120,128,0.12)', alignSelf: 'flex-start' },
  bubbleUser: { backgroundColor: ACCENT, alignSelf: 'flex-end' },
  composer: { flexDirection: 'row', gap: 8, marginVertical: 14 },
  input: { flex: 1, borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.3)', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  send: { width: 46, height: 46, borderRadius: 14, backgroundColor: ACCENT, alignItems: 'center', justifyContent: 'center' },
  btn: { padding: 16, borderRadius: 14, alignItems: 'center' },
  btnGhost: { borderWidth: 1.5, borderColor: 'rgba(120,120,128,0.4)' },
});
