import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BankCardVisual} from '../../components/BankCardVisual';
import {AvatarCircle} from '../../components/BeneficiaryComponents';
import {
  BellIcon,
  BeneficiaryShortcutIcon,
  BillShortcutIcon,
  CreditCardShortcutIcon,
  PiggyShortcutIcon,
  PrepaidShortcutIcon,
  ReportShortcutIcon,
  TransferShortcutIcon,
  WalletIcon,
  WithdrawShortcutIcon,
} from '../../components/Icons';
import {t} from '../../data/i18n';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  const insets = useSafeAreaInsets();
  const user = useAppStore(s => s.user);
  const cards = useAppStore(s => s.cards);
  const language = useAppStore(s => s.language);
  const messages = useAppStore(s => s.messages);

  const shortcuts: Array<{
    key: string;
    label: string;
    icon: React.ReactNode;
    route: keyof AppStackParamList;
  }> = [
    {key: 'accounts', label: t(language, 'accountAndCard'), icon: <WalletIcon size={28} />, route: 'Accounts'},
    {key: 'transfer', label: t(language, 'transfer'), icon: <TransferShortcutIcon size={28} />, route: 'Transfer'},
    {key: 'withdraw', label: t(language, 'withdraw'), icon: <WithdrawShortcutIcon size={28} />, route: 'Withdraw'},
    {key: 'prepaid', label: t(language, 'mobilePrepaid'), icon: <PrepaidShortcutIcon size={28} />, route: 'MobilePrepaid'},
    {key: 'bill', label: t(language, 'payTheBill'), icon: <BillShortcutIcon size={28} />, route: 'BillsMenu'},
    {key: 'save', label: t(language, 'saveOnline'), icon: <PiggyShortcutIcon size={28} />, route: 'SaveOnlineMenu'},
    {key: 'credit', label: t(language, 'creditCard'), icon: <CreditCardShortcutIcon size={28} />, route: 'CreditCard'},
    {key: 'report', label: t(language, 'transactionReport'), icon: <ReportShortcutIcon size={28} />, route: 'TransactionReport'},
    {key: 'beneficiary', label: t(language, 'beneficiary'), icon: <BeneficiaryShortcutIcon size={28} />, route: 'Beneficiary'},
  ];

  return (
    <View style={styles.root}>
      {/* Indigo Top Bar */}
      <View style={[styles.topBar, {paddingTop: Math.max(insets.top, 14) + 8}]}>
        <View style={styles.userRow}>
          <AvatarCircle name={user.name} avatarKey="push" size={46} />
          <Text style={styles.greeting}>{t(language, 'hiUser')}</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Messages')}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          style={styles.bellBtn}>
          <BellIcon size={26} color={colors.white} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{messages.length}</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Rounded White Body */}
      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {cards[0] ? (
            <View style={styles.cardWrap}>
              <BankCardVisual
                card={cards[0]}
                stacked
                onPress={() => navigation.navigate('Accounts', {initialTab: 'card'})}
              />
            </View>
          ) : null}

          <View style={styles.grid}>
            {shortcuts.map(item => (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.85}
                onPress={() => navigation.navigate(item.route as any)}
                style={[styles.tile, shadows.card]}>
                <View style={styles.tileIcon}>{item.icon}</View>
                <Text style={styles.tileLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  greeting: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.white,
    marginLeft: spacing.md,
  },
  bellBtn: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: 10,
    color: colors.white,
  },
  body: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  cardWrap: {
    marginBottom: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  tile: {
    width: '31%',
    aspectRatio: 0.96,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    paddingVertical: 10,
  },
  tileIcon: {
    marginBottom: 8,
  },
  tileLabel: {
    fontFamily: fonts.medium,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
