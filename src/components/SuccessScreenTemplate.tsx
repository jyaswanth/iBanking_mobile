import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, fonts, spacing} from '../theme';
import {AppButton} from './AppButton';
import {AppHeader} from './AppHeader';
import {ShieldSuccessIllustration, TransactionSuccessIllustration} from './Illustrations';

interface SuccessScreenTemplateProps {
  headerTitle?: string;
  title: string;
  message: React.ReactNode;
  buttonTitle?: string;
  illustration?: 'transaction' | 'shield';
  onConfirm: () => void;
  onBack?: () => void;
}

/**
 * Shared success screen template used across all transaction and password flows.
 */
export const SuccessScreenTemplate: React.FC<SuccessScreenTemplateProps> = ({
  headerTitle = '',
  title,
  message,
  buttonTitle = 'Confirm',
  illustration = 'transaction',
  onConfirm,
  onBack,
}) => {
  return (
    <View style={styles.container}>
      <AppHeader title={headerTitle} onBack={onBack} />
      <View style={styles.content}>
        <View style={styles.illustrationWrap}>
          {illustration === 'shield' ? (
            <ShieldSuccessIllustration />
          ) : (
            <TransactionSuccessIllustration />
          )}
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        <AppButton title={buttonTitle} onPress={onConfirm} style={styles.button} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  illustrationWrap: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  message: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  button: {
    width: '100%',
  },
});
