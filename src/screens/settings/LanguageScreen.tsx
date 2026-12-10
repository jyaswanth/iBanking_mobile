import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {CheckIcon} from '../../components/Icons';
import {LANGUAGES} from '../../data/i18n';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'Language'>;

export const LanguageScreen: React.FC<Props> = ({navigation}) => {
  const selectedLabel = useAppStore(s => s.selectedLanguageLabel);
  const setLanguage = useAppStore(s => s.setLanguage);
  const showToast = useAppStore(s => s.showToast);

  const handleSelect = (item: (typeof LANGUAGES)[number]) => {
    if (item.code === 'vi' || item.code === 'en') {
      setLanguage(item.code, item.label);
      showToast(`Language set to ${item.label}`, 'success');
    } else {
      setLanguage('en', item.label);
      showToast(`${item.label} selected (full UI translations: English & Vietnamese)`, 'info');
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Language" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {LANGUAGES.map(item => {
          const active = selectedLabel === item.label;
          return (
            <TouchableOpacity
              key={item.label}
              onPress={() => handleSelect(item)}
              activeOpacity={0.75}
              style={styles.row}>
              <View style={styles.left}>
                <View style={styles.flagBadge}>
                  <Text style={styles.flagText}>{item.flag}</Text>
                </View>
                <Text style={[styles.label, active && styles.labelActive]}>{item.label}</Text>
              </View>
              {active ? <CheckIcon size={20} color={colors.primary} /> : null}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagBadge: {
    width: 36,
    height: 24,
    borderRadius: radii.sm / 2,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  flagText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: colors.primary,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textSecondary,
  },
  labelActive: {
    color: colors.textPrimary,
    fontFamily: fonts.semiBold,
  },
});
