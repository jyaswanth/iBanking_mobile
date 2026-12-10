import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {AppButton} from '../components/AppButton';
import {AppHeader} from '../components/AppHeader';
import {BankCardVisual} from '../components/BankCardVisual';
import {useAppStore} from '../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../theme';

interface PlaceholderScreenProps {
  title: string;
  subtitle?: string;
  showHomePreview?: boolean;
  onBack?: () => void;
  onAction?: () => void;
  actionLabel?: string;
}

/**
 * Temporary Phase 1 screen used to verify navigation, fonts, theme, and shared components.
 */
export const PlaceholderScreen: React.FC<PlaceholderScreenProps> = ({
  title,
  subtitle = 'Phase 1 pipeline & component verification screen',
  showHomePreview = false,
  onBack,
  onAction,
  actionLabel,
}) => {
  const cards = useAppStore(s => s.cards);
  const showToast = useAppStore(s => s.showToast);
  const signIn = useAppStore(s => s.signIn);
  const signOut = useAppStore(s => s.signOut);

  return (
    <View style={styles.container}>
      <AppHeader title={title} onBack={onBack} variant={showHomePreview ? 'indigo' : 'light'} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, shadows.card]}>
          <Text style={styles.heading}>{title}</Text>
          <Text style={styles.sub}>{subtitle}</Text>
          {showHomePreview && cards[0] ? (
            <View style={styles.cardPreview}>
              <BankCardVisual card={cards[0]} stacked />
            </View>
          ) : null}
          <AppButton
            title={actionLabel || 'Test Toast Notification'}
            onPress={
              onAction ||
              (() => showToast('CaBank E-mobile Banking (RN 0.85.3) ready!', 'success'))
            }
            style={styles.btn}
          />
          {showHomePreview ? (
            <AppButton
              title="Test Auth Gate (Sign Out)"
              variant="outline"
              onPress={signOut}
              style={styles.btnSecondary}
            />
          ) : title === 'Sign in' ? (
            <AppButton
              title="Enter Placeholder Home"
              onPress={signIn}
              style={styles.btnSecondary}
            />
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.xl,
  },
  heading: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    color: colors.primary,
    marginBottom: 6,
  },
  sub: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  cardPreview: {
    marginBottom: spacing.xl,
  },
  btn: {
    marginTop: spacing.sm,
  },
  btnSecondary: {
    marginTop: spacing.md,
  },
});
