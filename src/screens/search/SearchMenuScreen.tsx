import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {
  BankIcon,
  PiggyShortcutIcon,
  ReportShortcutIcon,
  TransferShortcutIcon,
} from '../../components/Icons';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

interface SearchMenuScreenProps {
  navigation: any;
}

const ITEMS: Array<{
  title: string;
  subtitle: string;
  route: keyof AppStackParamList;
  bg: string;
}> = [
  {title: 'Branch', subtitle: 'Search for branch', route: 'Branch', bg: colors.primarySoft},
  {title: 'Interest rate', subtitle: 'Search for interest rate', route: 'InterestRate', bg: colors.orangeSoft},
  {title: 'Exchange rate', subtitle: 'Search for exchange rate', route: 'ExchangeRate', bg: colors.blueSoft},
  {title: 'Exchange', subtitle: 'Exchange amount of money', route: 'Exchange', bg: colors.coralSoft},
];

export const SearchMenuScreen: React.FC<SearchMenuScreenProps> = ({navigation}) => {
  const renderIcon = (route: keyof AppStackParamList) => {
    switch (route) {
      case 'Branch':
        return <BankIcon size={34} color={colors.primary} />;
      case 'InterestRate':
        return <PiggyShortcutIcon size={34} color={colors.orange} />;
      case 'ExchangeRate':
        return <ReportShortcutIcon size={34} color={colors.blue} />;
      default:
        return <TransferShortcutIcon size={34} color={colors.coral} />;
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Search" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {ITEMS.map(item => (
          <TouchableOpacity
            key={item.route}
            activeOpacity={0.85}
            onPress={() => navigation.navigate(item.route)}
            style={[styles.card, shadows.card]}>
            <View style={styles.textWrap}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.sub}>{item.subtitle}</Text>
            </View>
            <View style={[styles.iconBox, {backgroundColor: item.bg}]}>
              {renderIcon(item.route)}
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
    gap: 16,
    paddingBottom: spacing.xxl,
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
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  sub: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
