import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {BankCardVisual} from '../../components/BankCardVisual';
import {AvatarCircle} from '../../components/BeneficiaryComponents';
import {SegmentedTabs} from '../../components/SegmentedTabs';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'Accounts'>;

export const AccountsScreen: React.FC<Props> = ({navigation, route}) => {
  const user = useAppStore(s => s.user);
  const accounts = useAppStore(s => s.accounts);
  const cards = useAppStore(s => s.cards);

  const [activeTab, setActiveTab] = useState<'account' | 'card'>(
    route.params?.initialTab ?? 'account',
  );

  return (
    <View style={styles.root}>
      <AppHeader title="Account and card" onBack={() => navigation.goBack()} />
      <View style={styles.tabsWrap}>
        <SegmentedTabs
          tabs={[
            {id: 'account', label: 'Account'},
            {id: 'card', label: 'Card'},
          ]}
          activeId={activeTab}
          onChange={id => setActiveTab(id as 'account' | 'card')}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {activeTab === 'account' ? (
          <>
            <View style={styles.profileWrap}>
              <AvatarCircle name={user.name} avatarKey="push" size={88} />
              <Text style={styles.profileName}>{user.name}</Text>
            </View>

            {accounts.map(acc => (
              <View key={acc.id} style={[styles.accountCard, shadows.card]}>
                <View style={styles.accHeaderRow}>
                  <Text style={styles.accName}>{acc.name}</Text>
                  <Text style={styles.accNumber}>{acc.number}</Text>
                </View>
                <View style={styles.accDetailRow}>
                  <Text style={styles.accLabel}>Available balance</Text>
                  <Text style={styles.accValue}>{formatCurrency(acc.balance)}</Text>
                </View>
                <View style={styles.accDetailRow}>
                  <Text style={styles.accLabel}>Branch</Text>
                  <Text style={styles.accValue}>{acc.branch}</Text>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            {cards.map(card => (
              <View key={card.id} style={styles.cardItem}>
                <BankCardVisual
                  card={card}
                  onPress={() => navigation.navigate('CardDetails', {cardId: card.id})}
                />
              </View>
            ))}

            <AppButton
              title="Add card"
              onPress={() => navigation.navigate('AddCard', {returnTo: 'Accounts'})}
              style={styles.addCardBtn}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabsWrap: {
    backgroundColor: colors.white,
    paddingTop: spacing.xs,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  profileWrap: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  profileName: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.primary,
    marginTop: spacing.md,
  },
  accountCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  accHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  accName: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  accNumber: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  accDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  accLabel: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  accValue: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.primary,
  },
  cardItem: {
    marginBottom: spacing.xl,
  },
  addCardBtn: {
    marginTop: spacing.sm,
  },
});
