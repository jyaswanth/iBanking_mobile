import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {BankCardVisual} from '../../components/BankCardVisual';
import {
  CreditCardShortcutIcon,
  PrepaidShortcutIcon,
  TransferShortcutIcon,
  WalletIcon,
} from '../../components/Icons';
import {CreditCardPurchase} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'CreditCard'>;

const ICON_BG: Record<CreditCardPurchase['iconType'], string> = {
  camera: colors.primary,
  tv: colors.coral,
  headphones: colors.blue,
  laptop: colors.orange,
};

export const CreditCardScreen: React.FC<Props> = ({navigation}) => {
  const cards = useAppStore(s => s.cards);
  const purchases = useAppStore(s => s.creditCardPurchases);
  const setDraft = useAppStore(s => s.setDraft);

  const total = purchases.reduce((sum, item) => sum + item.amount, 0);

  const renderPurchaseIcon = (type: CreditCardPurchase['iconType']) => {
    switch (type) {
      case 'camera':
        return <WalletIcon size={20} color={colors.white} />;
      case 'tv':
        return <CreditCardShortcutIcon size={20} color={colors.white} />;
      case 'headphones':
        return <PrepaidShortcutIcon size={20} color={colors.white} />;
      case 'laptop':
        return <TransferShortcutIcon size={20} color={colors.white} />;
    }
  };

  const handlePay = () => {
    if (total <= 0 || !cards[0]) {
      return;
    }
    setDraft({
      creditCard: {
        cardId: cards[0].id,
        total,
      },
    });
    navigation.navigate('PayCreditCard');
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Credit card" variant="indigo" onBack={() => navigation.goBack()} />
      <View style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {cards[0] ? (
            <View style={styles.cardWrap}>
              <BankCardVisual card={cards[0]} stacked />
            </View>
          ) : null}

          <View style={[styles.listCard, shadows.card]}>
            {purchases.length === 0 ? (
              <Text style={styles.emptyText}>No pending credit card purchases.</Text>
            ) : (
              purchases.map((item, idx) => (
                <View
                  key={item.id}
                  style={[styles.row, idx < purchases.length - 1 && styles.rowDivider]}>
                  <View style={[styles.iconBox, {backgroundColor: ICON_BG[item.iconType]}]}>
                    {renderPurchaseIcon(item.iconType)}
                  </View>
                  <View style={styles.info}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <Text style={styles.itemDate}>{item.date}</Text>
                  </View>
                  <Text style={styles.itemAmount}>- {formatCurrency(item.amount)}</Text>
                </View>
              ))
            )}

            <View style={styles.dashedDivider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>TOTAL</Text>
              <Text style={styles.totalValue}>
                {total > 0 ? `-${formatCurrency(total)}` : '$0'}
              </Text>
            </View>
          </View>

          <AppButton title="Pay" onPress={handlePay} disabled={total <= 0} />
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
  sheet: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  cardWrap: {
    marginBottom: spacing.xl,
  },
  listCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  itemTitle: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  itemDate: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  itemAmount: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.coral,
  },
  dashedDivider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderLight,
    marginVertical: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.coral,
  },
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.md,
  },
});
