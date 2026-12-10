import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {AuthStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';
import {generateOtp} from '../../utils/format';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotCode'>;

export const ForgotCodeScreen: React.FC<Props> = ({navigation, route}) => {
  const {phone} = route.params;
  const showToast = useAppStore(s => s.showToast);

  const [code, setCode] = useState('');
  const [cooldown, setCooldown] = useState(60);

  useEffect(() => {
    if (cooldown <= 0) {
      return;
    }
    const timer = setTimeout(() => setCooldown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleResend = () => {
    if (cooldown > 0) {
      return;
    }
    const newCode = generateOtp(4);
    showToast(`New verification code: ${newCode}`, 'info');
    setCooldown(60);
  };

  const isValid = code.length === 4;

  return (
    <View style={styles.root}>
      <AppHeader title="Forgot password" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={[styles.card, shadows.card]}>
          <Text style={styles.label}>Type a code</Text>
          <View style={styles.codeRow}>
            <View style={styles.inputBox}>
              <TextInput
                value={code}
                onChangeText={t => setCode(t.replace(/\D/g, '').slice(0, 4))}
                placeholder="Code"
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
                maxLength={4}
                style={styles.input}
              />
            </View>
            <TouchableOpacity
              onPress={handleResend}
              disabled={cooldown > 0}
              style={[styles.resendBtn, cooldown > 0 && styles.resendDisabled]}>
              <Text style={styles.resendText}>{cooldown > 0 ? `${cooldown}s` : 'Resend'}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.info}>
            We texted you a code to verify your phone number{' '}
            <Text style={styles.phoneHighlight}>{phone}</Text>
          </Text>
          <Text style={styles.subInfo}>
            This code will expire 10 minutes after this message. If you don't get a message, tap Resend.
          </Text>

          <AppButton
            title="Change password"
            onPress={() => navigation.navigate('NewPassword', {phone})}
            disabled={!isValid}
          />
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPhone')}
          style={styles.changePhoneBtn}>
          <Text style={styles.changePhoneText}>Change your phone number</Text>
        </TouchableOpacity>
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
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: spacing.lg,
  },
  inputBox: {
    flex: 1,
    height: 46,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  input: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  resendBtn: {
    height: 46,
    paddingHorizontal: 22,
    borderRadius: radii.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendDisabled: {
    backgroundColor: colors.disabled,
  },
  resendText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.white,
  },
  info: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  phoneHighlight: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
  },
  subInfo: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  changePhoneBtn: {
    alignSelf: 'center',
    marginTop: spacing.xl,
    paddingVertical: 8,
  },
  changePhoneText: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.primary,
  },
});
