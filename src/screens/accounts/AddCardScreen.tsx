import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput} from '../../components/AppInput';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {SegmentedTabs} from '../../components/SegmentedTabs';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'AddCard'>;

export const AddCardScreen: React.FC<Props> = ({navigation, route}) => {
  const user = useAppStore(s => s.user);
  const addCard = useAppStore(s => s.addCard);
  const showToast = useAppStore(s => s.showToast);

  const [variant, setVariant] = useState<'visa' | 'mastercard'>('visa');
  const [cardNumber, setCardNumber] = useState('');
  const [holderName, setHolderName] = useState(user.name);
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const digits = cardNumber.replace(/\D/g, '');
  const numberValid = digits.length === 16;
  const holderValid = holderName.trim().length >= 2;
  const expiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
  const cvvValid = cvv.replace(/\D/g, '').length === 3;
  const isValid = numberValid && holderValid && expiryValid && cvvValid;

  const formatCardInput = (raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, 16);
    const groups = clean.match(/.{1,4}/g);
    setCardNumber(groups ? groups.join(' ') : clean);
  };

  const formatExpiryInput = (raw: string) => {
    const clean = raw.replace(/\D/g, '').slice(0, 4);
    if (clean.length >= 3) {
      setExpiry(`${clean.slice(0, 2)}/${clean.slice(2)}`);
    } else {
      setExpiry(clean);
    }
  };

  const handleAdd = () => {
    if (!isValid) {
      return;
    }
    addCard({
      holderName: holderName.trim(),
      label: variant === 'visa' ? 'CaBank Visa Platinum' : 'CaBank Mastercard Gold',
      cardNumber: digits,
      balance: 5000,
      validFrom: '12/26',
      goodThru: expiry,
      variant,
    });
    showToast('New card added!', 'success');
    if (route.params?.returnTo === 'ChooseCard') {
      navigation.goBack();
    } else {
      navigation.navigate('Accounts', {initialTab: 'card'});
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Add card" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={[styles.card, shadows.card]}>
          <Text style={styles.typeLabel}>Card network</Text>
          <View style={styles.tabsWrap}>
            <SegmentedTabs
              tabs={[
                {id: 'visa', label: 'Visa'},
                {id: 'mastercard', label: 'Mastercard'},
              ]}
              activeId={variant}
              onChange={id => setVariant(id as 'visa' | 'mastercard')}
            />
          </View>

          <AppInput
            label="Card number"
            value={cardNumber}
            onChangeText={formatCardInput}
            placeholder="4756 1234 5678 9018"
            keyboardType="number-pad"
            maxLength={19}
            error={cardNumber.length > 0 && !numberValid ? 'Enter 16-digit card number' : undefined}
          />

          <AppInput
            label="Cardholder name"
            value={holderName}
            onChangeText={setHolderName}
            placeholder="Push Puttichai"
            error={holderName.length > 0 && !holderValid ? 'Enter cardholder name' : undefined}
          />

          <View style={styles.row}>
            <AppInput
              label="Expiry (MM/YY)"
              value={expiry}
              onChangeText={formatExpiryInput}
              placeholder="12/28"
              keyboardType="number-pad"
              maxLength={5}
              containerStyle={styles.half}
              error={expiry.length > 0 && !expiryValid ? 'MM/YY' : undefined}
            />
            <AppInput
              label="CVV"
              value={cvv}
              onChangeText={t => setCvv(t.replace(/\D/g, '').slice(0, 3))}
              placeholder="123"
              keyboardType="number-pad"
              maxLength={3}
              secureTextEntry
              containerStyle={styles.half}
              error={cvv.length > 0 && !cvvValid ? '3 digits' : undefined}
            />
          </View>

          <AppButton title="Add card" onPress={handleAdd} disabled={!isValid} style={styles.btn} />
        </View>
      </KeyboardAvoidingWrapper>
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
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  typeLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  tabsWrap: {
    marginHorizontal: -spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
  btn: {
    marginTop: spacing.sm,
  },
});
