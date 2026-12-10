import React from 'react';
import {Linking, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {AvatarCircle} from '../../components/BeneficiaryComponents';
import {ChevronRightIcon} from '../../components/Icons';
import {t} from '../../data/i18n';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, spacing} from '../../theme';

interface SettingsScreenProps {
  navigation: any;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({navigation}) => {
  const user = useAppStore(s => s.user);
  const language = useAppStore(s => s.language);
  const touchIdEnabled = useAppStore(s => s.touchIdEnabled);
  const toggleTouchId = useAppStore(s => s.toggleTouchId);
  const signOut = useAppStore(s => s.signOut);
  const showToast = useAppStore(s => s.showToast);

  const handleCustomerCare = async () => {
    const url = 'tel:19008989';
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        showToast('Customer care: 19008989', 'info');
      }
    } catch {
      showToast('Customer care: 19008989', 'info');
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title={t(language, 'settingsTitle')} variant="indigo" />
      <View style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.profileWrap}>
            <AvatarCircle name={user.name} avatarKey="push" size={88} />
            <Text style={styles.userName}>{user.name}</Text>
          </View>

          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('ChangePassword')}>
            <Text style={styles.rowLabel}>{t(language, 'password')}</Text>
            <ChevronRightIcon size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.row}>
            <Text style={styles.rowLabel}>{t(language, 'touchId')}</Text>
            <Switch
              value={touchIdEnabled}
              onValueChange={val => toggleTouchId(val)}
              trackColor={{false: colors.border, true: colors.primaryLight}}
              thumbColor={touchIdEnabled ? colors.primary : colors.white}
            />
          </View>

          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Language')}>
            <Text style={styles.rowLabel}>{t(language, 'languages')}</Text>
            <ChevronRightIcon size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('AppInformation')}>
            <Text style={styles.rowLabel}>{t(language, 'appInformation')}</Text>
            <ChevronRightIcon size={20} color={colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.row} onPress={handleCustomerCare}>
            <Text style={styles.rowLabel}>{t(language, 'customerCare')}</Text>
            <View style={styles.rightGroup}>
              <Text style={styles.phoneText}>19008989</Text>
              <ChevronRightIcon size={20} color={colors.textMuted} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('DevScreens')}>
            <Text style={[styles.rowLabel, {color: colors.primary}]}>
              {t(language, 'devScreens')}
            </Text>
            <ChevronRightIcon size={20} color={colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.row, styles.lastRow]} onPress={signOut}>
            <Text style={[styles.rowLabel, {color: colors.coral}]}>{t(language, 'signOut')}</Text>
            <ChevronRightIcon size={20} color={colors.coral} />
          </TouchableOpacity>
        </ScrollView>
      </View>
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
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  profileWrap: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  userName: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.primary,
    marginTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  phoneText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
});
