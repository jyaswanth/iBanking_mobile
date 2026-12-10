import React, {useEffect} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useAppStore} from '../store/useAppStore';
import {colors, fonts, radii, shadows} from '../theme';

/**
 * Global non-blocking toast banner for OTP codes, confirmations, and feedback.
 */
export const Toast: React.FC = () => {
  const insets = useSafeAreaInsets();
  const toast = useAppStore(s => s.toast);
  const hideToast = useAppStore(s => s.hideToast);

  useEffect(() => {
    if (!toast.visible) {
      return;
    }
    const timer = setTimeout(() => {
      hideToast();
    }, 3500);
    return () => clearTimeout(timer);
  }, [toast.visible, toast.message, hideToast]);

  if (!toast.visible) {
    return null;
  }

  const bg =
    toast.type === 'error'
      ? colors.coral
      : toast.type === 'success'
      ? colors.primary
      : colors.textPrimary;

  return (
    <View style={[styles.wrapper, {top: Math.max(insets.top, 12) + 8}]} pointerEvents="box-none">
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={hideToast}
        style={[styles.banner, {backgroundColor: bg}, shadows.floating]}>
        <Text style={styles.text}>{toast.message}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 9999,
    alignItems: 'center',
  },
  banner: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radii.md,
    maxWidth: '100%',
  },
  text: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.white,
    textAlign: 'center',
  },
});
