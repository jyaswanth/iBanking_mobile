import React, {useEffect, useState} from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput, PasswordInput} from '../../components/AppInput';
import {FingerprintIcon} from '../../components/Icons';
import {LockIllustration} from '../../components/Illustrations';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {AuthStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, spacing} from '../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

export const SignInScreen: React.FC<Props> = ({navigation}) => {
  const signIn = useAppStore(s => s.signIn);
  const showToast = useAppStore(s => s.showToast);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);
  const [touchIdModal, setTouchIdModal] = useState(false);

  const idValid = identifier.trim().length >= 3;
  const passValid = password.length >= 6;
  const isValid = idValid && passValid;

  useEffect(() => {
    if (!touchIdModal) {
      return;
    }
    const timer = setTimeout(() => {
      setTouchIdModal(false);
      signIn();
      showToast('Signed in with Touch ID', 'success');
    }, 1500);
    return () => clearTimeout(timer);
  }, [touchIdModal, signIn, showToast]);

  const handleSignIn = () => {
    setTouched(true);
    if (!isValid) {
      return;
    }
    signIn();
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Sign in" variant="indigo" />
      <View style={styles.sheet}>
        <KeyboardAvoidingWrapper contentContainerStyle={styles.scroll}>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.subtitle}>Hello there, sign in to continue</Text>

          <View style={styles.illustrationWrap}>
            <LockIllustration />
          </View>

          <AppInput
            value={identifier}
            onChangeText={setIdentifier}
            placeholder="Phone number or username"
            autoCapitalize="none"
            error={touched && !idValid ? 'Enter at least 3 characters' : undefined}
          />

          <PasswordInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            error={touched && !passValid ? 'Password must be at least 6 characters' : undefined}
            containerStyle={styles.passwordField}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPhone')}
            style={styles.forgotWrap}>
            <Text style={styles.forgotText}>Forgot your password ?</Text>
          </TouchableOpacity>

          <AppButton title="Sign in" onPress={handleSignIn} disabled={!isValid} style={styles.signInBtn} />

          <TouchableOpacity
            onPress={() => setTouchIdModal(true)}
            activeOpacity={0.75}
            style={styles.fingerprintBtn}>
            <FingerprintIcon size={62} color={colors.primary} />
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.footerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingWrapper>
      </View>

      <Modal visible={touchIdModal} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.bioDialog}>
            <View style={styles.bioBody}>
              <FingerprintIcon size={44} color={colors.coral} />
              <Text style={styles.bioTitle}>Touch ID for iBanking</Text>
              <Text style={styles.bioSub}>Access to the application</Text>
            </View>
            <TouchableOpacity onPress={() => setTouchIdModal(false)} style={styles.bioCancel}>
              <Text style={styles.bioCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    marginVertical: spacing.lg,
  },
  passwordField: {
    marginBottom: spacing.xs,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    paddingVertical: 6,
    marginBottom: spacing.lg,
  },
  forgotText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  signInBtn: {
    marginBottom: spacing.lg,
  },
  fingerprintBtn: {
    alignSelf: 'center',
    padding: spacing.sm,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  bioDialog: {
    width: '100%',
    maxWidth: 280,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  bioBody: {
    padding: 20,
    alignItems: 'center',
  },
  bioTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginTop: 12,
  },
  bioSub: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  bioCancel: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingVertical: 13,
    alignItems: 'center',
  },
  bioCancelText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.blue,
  },
});
