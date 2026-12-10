import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'AppInformation'>;

export const AppInformationScreen: React.FC<Props> = ({navigation}) => {
  const selectedLanguageLabel = useAppStore(s => s.selectedLanguageLabel);

  const rows = [
    {label: 'Date of manufacture', value: 'Dec 2019'},
    {label: 'Version', value: '9.0.2'},
    {label: 'Language', value: selectedLanguageLabel},
  ];

  return (
    <View style={styles.root}>
      <AppHeader title="App information" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <Text style={styles.appName}>CaBank E-mobile Banking</Text>
        {rows.map(r => (
          <View key={r.label} style={styles.row}>
            <Text style={styles.label}>{r.label}</Text>
            <Text style={styles.value}>{r.value}</Text>
          </View>
        ))}
      </View>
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
    paddingTop: spacing.lg,
  },
  appName: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textSecondary,
  },
  value: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.primary,
  },
});
