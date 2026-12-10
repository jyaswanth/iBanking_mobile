import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {colors, fonts, radii, spacing} from '../theme';
import {numberToDollarWords} from '../utils/numberToWords';
import {ChevronDownIcon, ChevronsUpDownIcon, EyeIcon} from './Icons';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  containerStyle?: ViewStyle;
  rightAccessory?: React.ReactNode;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperText,
  containerStyle,
  rightAccessory,
  style,
  ...rest
}) => {
  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputBox, error ? styles.inputError : null]}>
        <TextInput
          placeholderTextColor={colors.textMuted}
          style={[styles.input, style]}
          {...rest}
        />
        {rightAccessory}
      </View>
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
};

export const PasswordInput: React.FC<Omit<AppInputProps, 'secureTextEntry' | 'rightAccessory'>> = props => {
  const [hidden, setHidden] = useState(true);
  return (
    <AppInput
      {...props}
      secureTextEntry={hidden}
      rightAccessory={
        <TouchableOpacity
          onPress={() => setHidden(h => !h)}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          style={styles.iconBtn}>
          <EyeIcon size={20} color={colors.textSecondary} off={hidden} />
        </TouchableOpacity>
      }
    />
  );
};

interface DropdownFieldProps {
  label?: string;
  placeholder: string;
  value?: string;
  onPress: () => void;
  helperText?: string;
  error?: string;
  upDown?: boolean;
  containerStyle?: ViewStyle;
}

export const DropdownField: React.FC<DropdownFieldProps> = ({
  label,
  placeholder,
  value,
  onPress,
  helperText,
  error,
  upDown = false,
  containerStyle,
}) => (
  <View style={[styles.wrapper, containerStyle]}>
    {label ? <Text style={styles.label}>{label}</Text> : null}
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[styles.inputBox, error ? styles.inputError : null]}>
      <Text style={[styles.dropdownText, !value && styles.placeholderText]} numberOfLines={1}>
        {value || placeholder}
      </Text>
      {upDown ? <ChevronsUpDownIcon size={18} /> : <ChevronDownIcon size={20} />}
    </TouchableOpacity>
    {error ? (
      <Text style={styles.errorText}>{error}</Text>
    ) : helperText ? (
      <Text style={styles.helperText}>{helperText}</Text>
    ) : null}
  </View>
);

interface AmountInputProps {
  label?: string;
  value: string;
  onChangeText: (val: string) => void;
  placeholder?: string;
  error?: string;
  showWords?: boolean;
  containerStyle?: ViewStyle;
}

export const AmountInput: React.FC<AmountInputProps> = ({
  label = 'Amount',
  value,
  onChangeText,
  placeholder = 'Amount',
  error,
  showWords = true,
  containerStyle,
}) => {
  const numeric = Number(value.replace(/[^0-9.]/g, ''));
  const words = showWords && numeric > 0 ? numberToDollarWords(numeric) : '';

  return (
    <AppInput
      label={label}
      value={value}
      onChangeText={txt => onChangeText(txt.replace(/[^0-9.]/g, ''))}
      placeholder={placeholder}
      keyboardType="numeric"
      error={error}
      helperText={words || undefined}
      containerStyle={containerStyle}
    />
  );
};

interface OtpInputProps {
  label?: string;
  value: string;
  onChangeText: (val: string) => void;
  onRequestOtp: () => void;
  error?: string;
  disabledGetOtp?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  label = 'Get OTP to verify transaction',
  value,
  onChangeText,
  onRequestOtp,
  error,
  disabledGetOtp = false,
}) => {
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) {
      return;
    }
    const timer = setTimeout(() => setCooldown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handlePress = () => {
    if (cooldown > 0 || disabledGetOtp) {
      return;
    }
    onRequestOtp();
    setCooldown(60);
  };

  const btnDisabled = disabledGetOtp || cooldown > 0;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.otpRow}>
        <View style={[styles.inputBox, styles.otpField, error ? styles.inputError : null]}>
          <TextInput
            value={value}
            onChangeText={t => onChangeText(t.replace(/\D/g, '').slice(0, 6))}
            placeholder="OTP"
            placeholderTextColor={colors.textMuted}
            keyboardType="number-pad"
            maxLength={6}
            style={styles.input}
          />
        </View>
        <TouchableOpacity
          onPress={handlePress}
          disabled={btnDisabled}
          style={[styles.otpBtn, btnDisabled && styles.otpBtnDisabled]}>
          <Text style={styles.otpBtnText}>{cooldown > 0 ? `${cooldown}s` : 'Get OTP'}</Text>
        </TouchableOpacity>
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  inputBox: {
    height: 46,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  inputError: {
    borderColor: colors.coral,
  },
  input: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  dropdownText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  placeholderText: {
    color: colors.textMuted,
    fontFamily: fonts.regular,
  },
  iconBtn: {
    paddingLeft: 8,
  },
  helperText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.primary,
    marginTop: 5,
    marginLeft: 4,
  },
  errorText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.coral,
    marginTop: 5,
    marginLeft: 4,
  },
  otpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  otpField: {
    flex: 1,
  },
  otpBtn: {
    height: 46,
    paddingHorizontal: 18,
    borderRadius: radii.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBtnDisabled: {
    backgroundColor: colors.disabled,
  },
  otpBtnText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.white,
  },
});
