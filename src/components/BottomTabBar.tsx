import React from 'react';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {t} from '../data/i18n';
import {useAppStore} from '../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../theme';
import {HomeIcon, MailIcon, SearchIcon, SettingsIcon} from './Icons';

/**
 * Custom bottom tab bar matching the screenshots: active tab is an indigo pill with its label.
 */
export const BottomTabBar: React.FC<BottomTabBarProps> = ({state, navigation}) => {
  const insets = useSafeAreaInsets();
  const language = useAppStore(s => s.language);

  const labelMap: Record<string, string> = {
    Home: t(language, 'tabHome'),
    Search: t(language, 'tabSearch'),
    Messages: t(language, 'tabMessage'),
    Settings: t(language, 'tabSetting'),
  };

  return (
    <View
      style={[
        styles.container,
        shadows.floating,
        {paddingBottom: Math.max(insets.bottom, 10)},
      ]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const label = labelMap[route.name] ?? route.name;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const iconColor = isFocused ? colors.white : colors.textSecondary;
        const renderIcon = () => {
          switch (route.name) {
            case 'Home':
              return <HomeIcon size={20} color={iconColor} filled={isFocused} />;
            case 'Search':
              return <SearchIcon size={20} color={iconColor} />;
            case 'Messages':
              return <MailIcon size={20} color={iconColor} filled={isFocused} />;
            case 'Settings':
              return <SettingsIcon size={20} color={iconColor} />;
            default:
              return null;
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.85}
            style={[styles.tabItem, isFocused && styles.tabItemActive]}>
            {renderIcon()}
            {isFocused && <Text style={styles.activeLabel}>{label}</Text>}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.white,
    paddingTop: 10,
    paddingHorizontal: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radii.pill,
  },
  tabItemActive: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
  },
  activeLabel: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.white,
    marginLeft: 8,
  },
});
