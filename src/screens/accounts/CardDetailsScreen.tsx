import React from 'react';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, spacing} from '../../theme';
import {formatCurrency} from '../../utils/format';

type Props = NativeStackScreenProps<AppStackParamList, 'CardDetails'>;

export const CardDetailsScreen: React.FC<Props> = ({navigation, route}) => {
  const {cardId} = route.params;
  const cards = useAppStore(s => s.cards);
  const deleteCard = useAppStore(s => s.deleteCard);
  const showToast = useAppStore(s => s.showToast);

  const card = cards.find(c => c.id === cardId) ?? cards[0];

  if (!card) {
    return (
      <View style={styles.root}>
        <AppHeader title="Card" onBack={() => navigation.goBack()} />
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>Card not found.</Text>
        </View>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete card',
      `Are you sure you want to delete card ${card.maskedNumber}?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => {
            deleteCard(card.id);
            showToast('Card deleted', 'info');
            navigation.navigate('Accounts', {initialTab: 'card'});
          },
        },
      ],
    );
  };

  const rows = [
    {label: 'Name', value: card.holderName},
    {label: 'Card number', value: card.maskedNumber},
    {label: 'Valid from', value: card.validFrom},
    {label: 'Good thru', value: card.goodThru},
    {label: 'Available balance', value: formatCurrency(card.balance, {decimals: 2})},
  ];

  return (
    <View style={styles.root}>
      <AppHeader title="Card" onBack={() => navigation.goBack()} />
      <View style={styles.body}>
        <View>
          {rows.map(r => (
            <View key={r.label} style={styles.row}>
              <Text style={styles.label}>{r.label}</Text>
              <Text style={styles.value}>{r.value}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
          <Text style={styles.deleteText}>Delete card</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textSecondary,
  },
  value: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.primary,
  },
  deleteBtn: {
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  deleteText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.coral,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
