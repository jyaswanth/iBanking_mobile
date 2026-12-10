import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors, fonts, spacing} from '../theme';
import {BackIcon} from './Icons';

interface AppHeaderProps {
  title: string;
  onBack?: () => void;
  variant?: 'light' | 'indigo';
  rightElement?: React.ReactNode;
}

/**
 * Shared screen header with optional back arrow, title, and right action.
 */
export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  onBack,
  variant = 'light',
  rightElement,
}) => {
  const insets = useSafeAreaInsets();
  const isIndigo = variant === 'indigo';
  const textColor = isIndigo ? colors.white : colors.textPrimary;

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top, spacing.md) + spacing.sm,
          backgroundColor: isIndigo ? colors.primary : colors.white,
        },
      ]}>
      <View style={styles.leftRow}>
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <BackIcon size={24} color={textColor} />
          </TouchableOpacity>
        )}
        <Text style={[styles.title, {color: textColor}]} numberOfLines={1}>
          {title}
        </Text>
      </View>
      {rightElement ? <View style={styles.right}>{rightElement}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backBtn: {
    marginRight: spacing.sm,
    padding: 4,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    lineHeight: 28,
    flexShrink: 1,
  },
  right: {
    marginLeft: spacing.sm,
  },
});
