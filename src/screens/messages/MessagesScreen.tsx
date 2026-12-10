import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {
  BankIcon,
  BellIcon,
  PrepaidShortcutIcon,
  WalletIcon,
  WithdrawShortcutIcon,
} from '../../components/Icons';
import {MessageThread} from '../../data/mockData';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

interface MessagesScreenProps {
  navigation: any;
}

const ICON_BG: Record<MessageThread['iconType'], string> = {
  bank: colors.primary,
  account: colors.coral,
  alert: colors.blue,
  paypal: colors.orange,
  withdraw: colors.teal,
};

export const MessagesScreen: React.FC<MessagesScreenProps> = ({navigation}) => {
  const messages = useAppStore(s => s.messages);

  const renderIcon = (type: MessageThread['iconType']) => {
    switch (type) {
      case 'bank':
        return <BankIcon size={22} color={colors.white} />;
      case 'account':
        return <WalletIcon size={22} color={colors.white} />;
      case 'alert':
        return <BellIcon size={22} color={colors.white} />;
      case 'paypal':
        return <PrepaidShortcutIcon size={22} color={colors.white} />;
      case 'withdraw':
        return <WithdrawShortcutIcon size={22} color={colors.white} />;
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Message" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {messages.map(thread => (
          <TouchableOpacity
            key={thread.id}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('MessageThread', {threadId: thread.id})}
            style={[styles.card, shadows.card]}>
            <View style={[styles.iconBox, {backgroundColor: ICON_BG[thread.iconType]}]}>
              {renderIcon(thread.iconType)}
            </View>
            <View style={styles.info}>
              <View style={styles.topRow}>
                <Text style={styles.title} numberOfLines={1}>
                  {thread.title}
                </Text>
                <Text style={styles.date}>{thread.date}</Text>
              </View>
              <Text style={styles.preview} numberOfLines={1}>
                {thread.preview}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: 14,
    paddingBottom: spacing.xxl,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  preview: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
