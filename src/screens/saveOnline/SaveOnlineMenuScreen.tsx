import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {PiggyShortcutIcon, ReportShortcutIcon} from '../../components/Icons';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'SaveOnlineMenu'>;

export const SaveOnlineMenuScreen: React.FC<Props> = ({navigation}) => {
  return (
    <View style={styles.root}>
      <AppHeader title="Save online" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.navigate('AddDeposit')}
          style={[styles.card, shadows.card]}>
          <View style={styles.textWrap}>
            <Text style={styles.title}>Add</Text>
            <Text style={styles.sub}>Add new save online account</Text>
          </View>
          <View style={[styles.iconBox, {backgroundColor: colors.orangeSoft}]}>
            <PiggyShortcutIcon size={36} color={colors.primary} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.navigate('DepositList')}
          style={[styles.card, shadows.card]}>
          <View style={styles.textWrap}>
            <Text style={styles.title}>Management</Text>
            <Text style={styles.sub}>Manage your save online account</Text>
          </View>
          <View style={[styles.iconBox, {backgroundColor: colors.primarySoft}]}>
            <ReportShortcutIcon size={36} color={colors.primary} />
          </View>
        </TouchableOpacity>
      </ScrollView>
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
    gap: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 112,
  },
  textWrap: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  sub: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
