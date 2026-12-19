import Feather from '@expo/vector-icons/Feather';
import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, ScrollViewInstance, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TypingDots } from '@/components/penny/TypingDots';
import { me } from '@/data/people';
import { replyTo, welcome } from '@/lib/penny';
import { colors, fontFamily, radius, space, type } from '@/lib/theme';

type Message = { id: number; from: 'penny' | 'you'; text: string };

const pennyAvatar = require('@/assets/images/penny.png');

function firstMessages() {
  const hello = welcome(me.firstName);
  return { messages: [{ id: 0, from: 'penny' as const, text: hello.text }], suggestions: hello.suggestions ?? [] };
}

export default function AskPenny() {
  const insets = useSafeAreaInsets();
  const start = firstMessages();
  const [messages, setMessages] = useState<Message[]>(start.messages);
  const [suggestions, setSuggestions] = useState<string[]>(start.suggestions);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setDraft('');
    setSuggestions([]);
    setMessages((m) => [...m, { id: nextId.current++, from: 'you', text }]);
    setTyping(true);
    const answer = replyTo(text);
    const delay = 700 + Math.min(900, answer.text.length * 4);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: 'penny', text: answer.text }]);
      setSuggestions(answer.suggestions ?? []);
      setTyping(false);
    }, delay);
  };

  const restart = () => {
    if (timer.current) clearTimeout(timer.current);
    const fresh = firstMessages();
    setMessages(fresh.messages);
    setSuggestions(fresh.suggestions);
    setTyping(false);
    setDraft('');
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Image source={pennyAvatar} style={styles.headerAvatar} accessibilityIgnoresInvertColors />
        <View style={{ flex: 1 }}>
          <Text style={type.heading} accessibilityRole="header">
            Ask Penny
          </Text>
          <Text style={type.caption}>Brindlepay support</Text>
        </View>
        <Pressable
          onPress={restart}
          accessibilityRole="button"
          accessibilityLabel="Start a new chat"
          hitSlop={8}
          style={({ pressed }) => [styles.newChat, pressed && { opacity: 0.7 }]}>
          <Feather name="edit" size={16} color={colors.brand} />
          <Text style={styles.newChatText}>New chat</Text>
        </Pressable>
      </View>

      <ScrollView
        ref={scroll}
        style={{ flex: 1 }}
        contentContainerStyle={styles.thread}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
        accessibilityLabel="Conversation with Penny">
        {messages.map((m) =>
          m.from === 'penny' ? (
            <View key={m.id} style={styles.pennyRow}>
              <Image source={pennyAvatar} style={styles.bubbleAvatar} accessibilityIgnoresInvertColors />
              <View style={[styles.bubble, styles.pennyBubble]} accessible accessibilityLabel={`Penny: ${m.text}`}>
                <Text style={styles.pennyText} selectable>
                  {m.text}
                </Text>
              </View>
            </View>
          ) : (
            <View key={m.id} style={[styles.bubble, styles.youBubble]} accessible accessibilityLabel={`You: ${m.text}`}>
              <Text style={styles.youText} selectable>
                {m.text}
              </Text>
            </View>
          ),
        )}
        {typing ? (
          <View style={styles.pennyRow}>
            <Image source={pennyAvatar} style={styles.bubbleAvatar} accessibilityIgnoresInvertColors />
            <View style={[styles.bubble, styles.pennyBubble]}>
              <TypingDots />
            </View>
          </View>
        ) : null}
        {suggestions.length > 0 && !typing ? (
          <View style={styles.chips}>
            {suggestions.map((s) => (
              <Pressable
                key={s}
                onPress={() => ask(s)}
                accessibilityRole="button"
                accessibilityLabel={s}
                style={({ pressed }) => [styles.chip, pressed && { backgroundColor: colors.brandSoft }]}>
                <Text style={styles.chipText}>{s}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.composer}>
        <Text style={styles.policy}>Penny answers in your language and never shares internal notes.</Text>
        <View style={styles.inputRow}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Message Penny"
            placeholderTextColor={colors.muted}
            accessibilityLabel="Message Penny"
            returnKeyType="send"
            onSubmitEditing={() => ask(draft)}
            submitBehavior="submit"
            maxLength={300}
            style={styles.input}
          />
          <Pressable
            onPress={() => ask(draft)}
            disabled={!draft.trim() || typing}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !draft.trim() || typing }}
            style={[styles.send, (!draft.trim() || typing) && { backgroundColor: colors.disabled }]}>
            <Feather name="arrow-up" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  headerAvatar: { width: 40, height: 40 },
  newChat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.brandSoft,
  },
  newChatText: { ...type.caption, color: colors.brand, fontWeight: '600' },
  thread: { padding: space.xl, gap: space.md },
  pennyRow: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm, maxWidth: '88%' },
  bubbleAvatar: { width: 26, height: 26, marginBottom: 2 },
  bubble: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  pennyBubble: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderBottomLeftRadius: 6, flexShrink: 1 },
  youBubble: { alignSelf: 'flex-end', maxWidth: '80%', backgroundColor: colors.brand, borderBottomRightRadius: 6 },
  pennyText: { ...type.body, fontSize: 15, lineHeight: 21 },
  youText: { ...type.body, fontSize: 15, lineHeight: 21, color: '#FFFFFF' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, paddingLeft: 34, paddingTop: space.xs },
  chip: {
    borderWidth: 1,
    borderColor: colors.brandMid,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: colors.surface,
  },
  chipText: { ...type.small, color: colors.brand, fontWeight: '600' },
  composer: {
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    paddingBottom: space.md,
    gap: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
  policy: { ...type.caption, fontSize: 12, textAlign: 'center' },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  input: {
    ...type.body,
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: space.lg,
    paddingVertical: 11,
    fontFamily,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
