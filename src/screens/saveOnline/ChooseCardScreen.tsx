import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {BankCardVisual} from '../../components/BankCardVisual';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'ChooseCard'>;

export const ChooseCardScreen: React.FC<Props> = ({navigation}) => {
  const cards = useAppStore(s => s.cards);
  const setDraft = useAppStore(s => s.setDraft);

  const handleSelectCard = (id: string, maskedNumber: string) => {
    setDraft({
      deposit: {
        sourceId: id,
        sourceLabel: maskedNumber,
        termMonths: 12,
        interestRate: 5,
        amount: 0,
      },
    });
    navigation.goBack();
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Choose card" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {cards.map(card => (
          <View key={card.id} style={styles.cardWrap}>
            <BankCardVisual
              card={card}
              onPress={() => handleSelectCard(card.id, card.maskedNumber)}
            />
          </View>
        ))}

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('AddCard', {returnTo: 'ChooseCard'})}
          style={styles.addDashed}>
          <Text style={styles.addText}>Add new card</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  cardWrap: {
    marginBottom: spacing.xl,
  },
  addDashed: {
    height: 54,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.disabled,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.primaryLight,
  },
});
