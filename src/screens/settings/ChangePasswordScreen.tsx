import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {PasswordInput} from '../../components/AppInput';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {AppStackParamList} from '../../navigation/types';
import {colors, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'ChangePassword'>;

export const ChangePasswordScreen: React.FC<Props> = ({navigation}) => {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const currentValid = currentPass.length >= 6;
  const newValid = newPass.length >= 6;
  const matchValid = confirmPass.length > 0 && newPass === confirmPass;
  const isValid = currentValid && newValid && matchValid;

  return (
    <View style={styles.root}>
      <AppHeader title="Change password" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={[styles.card, shadows.card]}>
          <PasswordInput
            label="Current password"
            value={currentPass}
            onChangeText={setCurrentPass}
            placeholder="Current password"
            error={currentPass.length > 0 && !currentValid ? 'Minimum 6 characters' : undefined}
          />
          <PasswordInput
            label="New password"
            value={newPass}
            onChangeText={setNewPass}
            placeholder="New password"
            error={newPass.length > 0 && !newValid ? 'Minimum 6 characters' : undefined}
          />
          <PasswordInput
            label="Confirm password"
            value={confirmPass}
            onChangeText={setConfirmPass}
            placeholder="Confirm new password"
            error={confirmPass.length > 0 && !matchValid ? 'Passwords do not match' : undefined}
          />

          <AppButton
            title="Change password"
            onPress={() => navigation.navigate('PasswordChanged', {fromSettings: true})}
            disabled={!isValid}
            style={styles.btn}
          />
        </View>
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
  btn: {
    marginTop: spacing.md,
  },
});
