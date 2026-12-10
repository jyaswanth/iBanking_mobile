import React from 'react';
import {ActivityIndicator, StyleSheet, Text, TouchableOpacity, ViewStyle} from 'react-native';
import {colors, fonts, radii} from '../theme';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'danger' | 'outline';
  style?: ViewStyle;
}

/**
 * Shared rounded button: primary indigo, pale lavender when disabled, coral for danger.
 */
export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  style,
}) => {
  const isOutline = variant === 'outline';
  const bgColor = disabled
    ? colors.disabled
    : variant === 'danger'
    ? colors.coral
    : isOutline
    ? 'transparent'
    : colors.primary;

  const textColor = isOutline ? colors.primary : colors.white;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.button,
        {backgroundColor: bgColor},
        isOutline && styles.outline,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, {color: textColor}]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  text: {
    fontFamily: fonts.medium,
    fontSize: 16,
  },
});
