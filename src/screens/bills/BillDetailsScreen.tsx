import React, {useEffect} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {BillReceiptCard} from '../../components/BillReceiptCard';
import {WalletCoinsIllustration} from '../../components/Illustrations';
import {BillCategory} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'BillDetails'>;

const TITLES: Record<BillCategory, string> = {
  electric: 'Electric bill',
  water: 'Water bill',
  mobile: 'Mobile bill',
  internet: 'Internet bill',
};

const FEE_LABELS: Record<BillCategory, string> = {
  electric: 'Electric fee',
  water: 'Water fee',
  mobile: 'Mobile fee',
  internet: 'Internet fee',
};

export const BillDetailsScreen: React.FC<Props> = ({navigation, route}) => {
  const {category} = route.params;
  const draft = useAppStore(s => s.draft.bill);

  useEffect(() => {
    if (!draft) {
      navigation.replace('BillCode', {category});
    }
  }, [draft, category, navigation]);

  if (!draft) {
    return null;
  }

  return (
    <View style={styles.root}>
      <AppHeader title={TITLES[category]} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.illustrationWrap}>
          <WalletCoinsIllustration />
          <Text style={styles.period}>
            {draft.fromDate} - {draft.toDate}
          </Text>
        </View>

        <BillReceiptCard
          rows={[
            ...(draft.company ? [{label: 'Company', value: draft.company}] : []),
            {label: 'Name', value: draft.customerName},
            {label: 'Address', value: draft.address},
            {label: 'Phone number', value: draft.phone},
            {label: 'Code', value: draft.code},
            {label: 'From', value: draft.fromDate},
            {label: 'To', value: draft.toDate},
          ]}
          feeLabel={FEE_LABELS[category]}
          feeValue={formatCurrency(draft.fee)}
          taxValue={formatCurrency(draft.tax)}
          totalValue={formatCurrency(draft.total)}
        />

        <AppButton
          title="Pay the bill"
          onPress={() => navigation.navigate('PayBill', {category})}
        />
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
    paddingBottom: spacing.xxl,
  },
  illustrationWrap: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  period: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
