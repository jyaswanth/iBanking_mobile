import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput, PasswordInput} from '../../components/AppInput';
import {CheckIcon} from '../../components/Icons';
import {SignUpIllustration} from '../../components/Illustrations';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {AuthStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, spacing} from '../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({navigation}) => {
  const showToast = useAppStore(s => s.showToast);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const nameValid = name.trim().length >= 2;
  const phoneValid = phone.replace(/\D/g, '').length >= 8;
  const passValid = password.length >= 6;
  const isValid = nameValid && phoneValid && passValid && agreed;

  const handleSignUp = () => {
    if (!isValid) {
      return;
    }
    showToast('Account created successfully! Please sign in.', 'success');
    navigation.navigate('SignIn');
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Sign up" variant="indigo" onBack={() => navigation.goBack()} />
      <View style={styles.sheet}>
        <KeyboardAvoidingWrapper contentContainerStyle={styles.scroll}>
          <Text style={styles.welcome}>Welcome to us,</Text>
          <Text style={styles.subtitle}>Hello there, create new account</Text>

          <View style={styles.illustrationWrap}>
            <SignUpIllustration />
          </View>

          <AppInput
            value={name}
            onChangeText={setName}
            placeholder="Name"
            error={name.length > 0 && !nameValid ? 'Enter your full name' : undefined}
          />

          <AppInput
            value={phone}
            onChangeText={setPhone}
            placeholder="(+84) 332249402"
            keyboardType="phone-pad"
            error={phone.length > 0 && !phoneValid ? 'Enter a valid phone number' : undefined}
          />

          <PasswordInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            error={password.length > 0 && !passValid ? 'Minimum 6 characters' : undefined}
          />

          <View style={styles.termsRow}>
            <TouchableOpacity
              onPress={() => setAgreed(a => !a)}
              activeOpacity={0.8}
              style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed ? <CheckIcon size={16} color={colors.primary} /> : null}
            </TouchableOpacity>
            <Text style={styles.termsText}>
              By creating an account you agree to our{' '}
              <Text
                style={styles.termsLink}
                onPress={() => showToast('CaBank Terms & Conditions: Standard digital banking agreement.', 'info')}>
                Terms and Conditions
              </Text>
            </Text>
          </View>

          <AppButton title="Sign up" onPress={handleSignUp} disabled={!isValid} style={styles.btn} />

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingWrapper>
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
    backgroundColor: colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  welcome: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.primary,
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textPrimary,
    marginTop: 2,
  },
  illustrationWrap: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
    marginBottom: spacing.lg,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  termsText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textPrimary,
  },
  termsLink: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
  },
  btn: {
    marginBottom: spacing.lg,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textPrimary,
  },
  footerLink: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.primary,
  },
});
