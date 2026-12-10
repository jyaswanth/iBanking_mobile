import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {
  BillShortcutIcon,
  PrepaidShortcutIcon,
  TransferShortcutIcon,
  WithdrawShortcutIcon,
} from '../../components/Icons';
import {BillCategory} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'BillsMenu'>;

const BILL_ITEMS: Array<{
  category: BillCategory;
  title: string;
  subtitle: string;
  accent: string;
}> = [
  {category: 'electric', title: 'Electric bill', subtitle: 'Pay electric bill this month', accent: colors.orangeSoft},
  {category: 'water', title: 'Water bill', subtitle: 'Pay water bill this month', accent: colors.blueSoft},
  {category: 'mobile', title: 'Mobile bill', subtitle: 'Pay mobile bill this month', accent: colors.coralSoft},
  {category: 'internet', title: 'Internet bill', subtitle: 'Pay internet bill this month', accent: colors.tealSoft},
];

export const BillsMenuScreen: React.FC<Props> = ({navigation}) => {
  const renderIcon = (cat: BillCategory) => {
    switch (cat) {
      case 'electric':
        return <BillShortcutIcon size={34} color={colors.orange} />;
      case 'water':
        return <WithdrawShortcutIcon size={34} color={colors.blue} />;
      case 'mobile':
        return <PrepaidShortcutIcon size={34} color={colors.coral} />;
      case 'internet':
        return <TransferShortcutIcon size={34} color={colors.primary} />;
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Pay the bill"
        onBack={() => navigation.goBack()}
        rightElement={
          <TouchableOpacity onPress={() => navigation.navigate('PaymentHistory')}>
            <Text style={styles.historyLink}>Payment history</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.content}>
        {BILL_ITEMS.map(item => (
          <TouchableOpacity
            key={item.category}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('BillCode', {category: item.category})}
            style={[styles.card, shadows.card]}>
            <View style={styles.textWrap}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSub}>{item.subtitle}</Text>
            </View>
            <View style={[styles.iconBox, {backgroundColor: item.accent}]}>
              {renderIcon(item.category)}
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
  historyLink: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.primary,
  },
  content: {
    padding: spacing.lg,
    gap: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 108,
  },
  textWrap: {
    flex: 1,
    paddingRight: 12,
  },
  cardTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  cardSub: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  iconBox: {
    width: 68,
    height: 68,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
