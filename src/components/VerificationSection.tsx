import React, {useEffect, useState} from 'react';
import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useAppStore} from '../store/useAppStore';
import {colors, fonts, radii, spacing} from '../theme';
import {generateOtp} from '../utils/format';
import {OtpInput} from './AppInput';
import {FaceIdIcon, FingerprintIcon} from './Icons';

interface VerificationSectionProps {
  contextLabel: string;
  verified: boolean;
  onVerified: () => void;
  preferFaceId?: boolean;
}

/**
 * Shared verification widget supporting OTP (with toast + Message thread + 60s cooldown),
 * simulated Touch ID dialog, and simulated Face ID dialog.
 */
export const VerificationSection: React.FC<VerificationSectionProps> = ({
  contextLabel,
  verified,
  onVerified,
  preferFaceId = false,
}) => {
  const touchIdEnabled = useAppStore(s => s.touchIdEnabled);
  const showToast = useAppStore(s => s.showToast);
  const addOtpMessage = useAppStore(s => s.addOtpMessage);

  const [mode, setMode] = useState<'biometric' | 'otp'>(touchIdEnabled ? 'biometric' : 'otp');
  const [biometricModalVisible, setBiometricModalVisible] = useState(false);
  const [otpTyped, setOtpTyped] = useState('');
  const [expectedOtp, setExpectedOtp] = useState<string | null>(null);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!biometricModalVisible) {
      return;
    }
    const timer = setTimeout(() => {
      setBiometricModalVisible(false);
      onVerified();
      showToast(`${preferFaceId ? 'Face ID' : 'Touch ID'} verified`, 'success');
    }, 1500);
    return () => clearTimeout(timer);
  }, [biometricModalVisible, onVerified, preferFaceId, showToast]);

  const handleRequestOtp = () => {
    const code = generateOtp(6);
    setExpectedOtp(code);
    setOtpError(undefined);
    addOtpMessage(code, contextLabel);
    showToast(`Your OTP code is ${code} (also sent to Messages)`, 'info');
  };

  const handleOtpChange = (val: string) => {
    setOtpTyped(val);
    if (expectedOtp && val === expectedOtp) {
      setOtpError(undefined);
      onVerified();
    } else if (val.length === 6 && expectedOtp && val !== expectedOtp) {
      setOtpError('Invalid OTP code. Please check and try again.');
    } else {
      setOtpError(undefined);
    }
  };

  if (mode === 'biometric') {
    return (
      <View style={styles.bioWrap}>
        <Text style={styles.bioLabel}>
          {preferFaceId ? 'Use Face ID to verify transaction' : 'Use Touch ID to verify transaction'}
        </Text>
        <TouchableOpacity
          onPress={() => !verified && setBiometricModalVisible(true)}
          activeOpacity={0.75}
          style={styles.bioButton}>
          {preferFaceId ? (
            <FaceIdIcon size={64} color={verified ? colors.primary : colors.disabled} />
          ) : (
            <FingerprintIcon size={64} color={verified ? colors.primary : colors.primaryLight} />
          )}
        </TouchableOpacity>
        <Text style={styles.bioHint}>
          {verified ? 'Verified! Tap Confirm below.' : `Tap icon to verify with ${preferFaceId ? 'Face ID' : 'Touch ID'}`}
        </Text>
        <TouchableOpacity onPress={() => setMode('otp')} style={styles.fallbackLink}>
          <Text style={styles.fallbackText}>Use OTP instead</Text>
        </TouchableOpacity>

        <Modal visible={biometricModalVisible} transparent animationType="fade">
          <View style={styles.modalBackdrop}>
            <View style={styles.bioDialog}>
              <View style={styles.bioDialogBody}>
                {preferFaceId ? (
                  <FaceIdIcon size={44} color={colors.primary} />
                ) : (
                  <FingerprintIcon size={44} color={colors.coral} />
                )}
                <Text style={styles.bioDialogTitle}>
                  {preferFaceId ? 'Face ID for iBanking' : 'Touch ID for iBanking'}
                </Text>
                <Text style={styles.bioDialogSubtitle}>Access to the application</Text>
              </View>
              <TouchableOpacity
                onPress={() => setBiometricModalVisible(false)}
                style={styles.bioDialogCancel}>
                <Text style={styles.bioDialogCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  return (
    <View>
      <OtpInput
        value={otpTyped}
        onChangeText={handleOtpChange}
        onRequestOtp={handleRequestOtp}
        error={otpError}
      />
      {touchIdEnabled && (
        <TouchableOpacity onPress={() => setMode('biometric')} style={styles.fallbackLink}>
          <Text style={styles.fallbackText}>
            Use {preferFaceId ? 'Face ID' : 'Touch ID'} instead
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  bioWrap: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  bioLabel: {
    alignSelf: 'flex-start',
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  bioButton: {
    padding: spacing.sm,
  },
  bioHint: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  fallbackLink: {
    marginTop: spacing.sm,
    alignSelf: 'center',
    paddingVertical: 4,
  },
  fallbackText: {
    fontFamily: fonts.medium,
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
  bioDialogBody: {
    padding: 20,
    alignItems: 'center',
  },
  bioDialogTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginTop: 12,
    textAlign: 'center',
  },
  bioDialogSubtitle: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  bioDialogCancel: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingVertical: 13,
    alignItems: 'center',
  },
  bioDialogCancelText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.blue,
  },
});
