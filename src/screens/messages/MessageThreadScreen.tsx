import React, {useRef, useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {ChevronRightIcon} from '../../components/Icons';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'MessageThread'>;

export const MessageThreadScreen: React.FC<Props> = ({navigation, route}) => {
  const insets = useSafeAreaInsets();
  const {threadId} = route.params;
  const thread = useAppStore(s => s.messages.find(m => m.id === threadId));
  const sendMessage = useAppStore(s => s.sendMessage);

  const [text, setText] = useState('');
  const listRef = useRef<FlatList>(null);

  if (!thread) {
    return (
      <View style={styles.root}>
        <AppHeader title="Message" onBack={() => navigation.goBack()} />
      </View>
    );
  }

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }
    sendMessage(thread.id, trimmed);
    setText('');
    setTimeout(() => listRef.current?.scrollToEnd({animated: true}), 80);
  };

  const canSend = text.trim().length > 0;

  return (
    <View style={styles.root}>
      <AppHeader title={thread.title} onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <FlatList
          ref={listRef}
          data={thread.messages}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({item}) => {
            const isMe = item.sender === 'me';
            return (
              <View style={styles.msgWrap}>
                {item.dateLabel ? <Text style={styles.dateLabel}>{item.dateLabel}</Text> : null}
                <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
                  <Text style={[styles.msgText, isMe ? styles.msgTextMe : styles.msgTextThem]}>
                    {item.text}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        <View style={[styles.inputBar, {paddingBottom: Math.max(insets.bottom, 12)}]}>
          <View style={styles.inputBox}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Type something...."
              placeholderTextColor={colors.textMuted}
              style={styles.input}
            />
          </View>
          <TouchableOpacity
            onPress={handleSend}
            disabled={!canSend}
            style={[styles.sendBtn, canSend && styles.sendBtnActive]}>
            <ChevronRightIcon size={22} color={colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  flex: {
    flex: 1,
  },
  listContent: {
    padding: spacing.lg,
    gap: 12,
  },
  msgWrap: {
    marginBottom: 4,
  },
  dateLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 10,
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  msgText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  msgTextThem: {
    color: colors.textPrimary,
  },
  msgTextMe: {
    color: colors.white,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
    backgroundColor: colors.white,
    gap: 10,
  },
  inputBox: {
    flex: 1,
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  input: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.disabled,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnActive: {
    backgroundColor: colors.primary,
  },
});
