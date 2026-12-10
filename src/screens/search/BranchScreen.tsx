import React, {useMemo, useState} from 'react';
import {FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import Svg, {Path, Rect} from 'react-native-svg';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppHeader} from '../../components/AppHeader';
import {CloseIcon, MapPinIcon, SearchIcon} from '../../components/Icons';
import {BRANCH_LOCATIONS} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'Branch'>;

export const BranchScreen: React.FC<Props> = ({navigation}) => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(BRANCH_LOCATIONS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...BRANCH_LOCATIONS].sort((a, b) => a.distanceMeters - b.distanceMeters);
    if (!q) {
      return sorted;
    }
    return sorted.filter(b => b.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <View style={styles.root}>
      <AppHeader title="Branch" onBack={() => navigation.goBack()} />

      {/* Static Vector Map with Pins */}
      <View style={styles.mapContainer}>
        <Svg width="100%" height="100%" viewBox="0 0 375 260" preserveAspectRatio="none">
          <Rect x="0" y="0" width="375" height="260" fill="#EFF1F5" />
          <Path d="M0 140 Q120 110 210 155 T375 120" stroke="#D5DBE6" strokeWidth={18} fill="none" />
          <Path d="M40 0 L150 260" stroke="#FFFFFF" strokeWidth={6} />
          <Path d="M220 0 L185 260" stroke="#FFFFFF" strokeWidth={5} />
          <Path d="M0 80 L375 95" stroke="#FFFFFF" strokeWidth={5} />
          <Path d="M0 190 L375 170" stroke="#FFFFFF" strokeWidth={4} />
        </Svg>

        {BRANCH_LOCATIONS.map(b => {
          const active = b.id === selectedId;
          return (
            <TouchableOpacity
              key={b.id}
              onPress={() => setSelectedId(b.id)}
              style={[
                styles.pinWrap,
                {left: `${b.xPercent}%`, top: `${b.yPercent}%`},
              ]}>
              <MapPinIcon
                size={active ? 32 : 24}
                color={active ? colors.coral : colors.primary}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Bottom Sheet List */}
      <View style={[styles.sheet, shadows.floating]}>
        <View style={styles.handle} />
        <View style={styles.searchBox}>
          <SearchIcon size={18} color={colors.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Bank"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <CloseIcon size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => {
            const active = item.id === selectedId;
            return (
              <TouchableOpacity
                onPress={() => setSelectedId(item.id)}
                style={styles.row}
                activeOpacity={0.7}>
                <MapPinIcon size={20} color={active ? colors.coral : colors.primary} />
                <Text style={[styles.branchName, active && styles.branchNameActive]}>
                  {item.name}
                </Text>
                <Text style={styles.distance}>{item.distanceLabel}</Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  mapContainer: {
    height: 250,
    position: 'relative',
    overflow: 'hidden',
  },
  pinWrap: {
    position: 'absolute',
    transform: [{translateX: -12}, {translateY: -24}],
  },
  sheet: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    marginTop: -22,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderLight,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  searchBox: {
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  branchName: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.textPrimary,
    marginLeft: 10,
  },
  branchNameActive: {
    color: colors.primary,
    fontFamily: fonts.semiBold,
  },
  distance: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
