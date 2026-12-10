import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput} from '../../components/AppInput';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {AuthStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {generateOtp} from '../../utils/format';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPhone'>;

export const ForgotPhoneScreen: React.FC<Props> = ({navigation}) => {
  const showToast = useAppStore(s => s.showToast);
  const [phone, setPhone] = useState('');

  const digits = phone.replace(/\D/g, '');
  const isValid = digits.length >= 8;

  const handleSend = () => {
    if (!isValid) {
      return;
    }
    const code = generateOtp(4);
    showToast(`Verification code: ${code}`, 'info');
    navigation.navigate('ForgotCode', {phone: `(+84) ${digits}`});
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Forgot password" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={[styles.card, shadows.card]}>
          <AppInput
            label="Type your phone number"
            value={phone}
            onChangeText={setPhone}
            placeholder="(+84) 0398829123"
            keyboardType="phone-pad"
            error={phone.length > 0 && !isValid ? 'Enter at least 8 digits' : undefined}
          />
          <Text style={styles.info}>
            We texted you a code to verify your phone number
          </Text>
          <AppButton title="Send" onPress={handleSend} disabled={!isValid} style={styles.btn} />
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
  info: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textPrimary,
    marginTop: 4,
    marginBottom: spacing.xl,
  },
  btn: {
    width: '100%',
  },
});
