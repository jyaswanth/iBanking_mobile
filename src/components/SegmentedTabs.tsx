import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors, fonts, radii, spacing} from '../theme';

interface TabOption {
  id: string;
  label: string;
}

interface SegmentedTabsProps {
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
}

/**
 * Two-tab pill switcher (e.g. Account / Card).
 */
export const SegmentedTabs: React.FC<SegmentedTabsProps> = ({tabs, activeId, onChange}) => (
  <View style={styles.segRow}>
    {tabs.map(tab => {
      const active = tab.id === activeId;
      return (
        <TouchableOpacity
          key={tab.id}
          onPress={() => onChange(tab.id)}
          activeOpacity={0.85}
          style={[styles.segTab, active ? styles.segTabActive : styles.segTabInactive]}>
          <Text style={[styles.segText, active ? styles.segTextActive : styles.segTextInactive]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

interface FilterChipsProps {
  chips: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
}

/**
 * Horizontal filter chip row (used on Payment history).
 */
export const FilterChips: React.FC<FilterChipsProps> = ({chips, activeId, onChange}) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.chipScroll}>
    {chips.map(chip => {
      const active = chip.id === activeId;
      return (
        <TouchableOpacity
          key={chip.id}
          onPress={() => onChange(chip.id)}
          activeOpacity={0.85}
          style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}>
          <Text style={[styles.chipText, active ? styles.chipTextActive : styles.chipTextInactive]}>
            {chip.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  segRow: {
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  segTab: {
    flex: 1,
    height: 44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segTabActive: {
    backgroundColor: colors.primary,
  },
  segTabInactive: {
    backgroundColor: colors.primarySoft,
  },
  segText: {
    fontFamily: fonts.medium,
    fontSize: 15,
  },
  segTextActive: {
    color: colors.white,
  },
  segTextInactive: {
    color: colors.textPrimary,
  },
  chipScroll: {
    paddingHorizontal: spacing.lg,
    gap: 10,
    paddingBottom: spacing.md,
  },
  chip: {
    height: 40,
    paddingHorizontal: 22,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipInactive: {
    backgroundColor: colors.primarySoft,
  },
  chipText: {
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  chipTextActive: {
    color: colors.white,
  },
  chipTextInactive: {
    color: colors.textPrimary,
  },
});
