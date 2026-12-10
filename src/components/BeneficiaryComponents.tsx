import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {BeneficiaryItem, TransferType} from '../data/mockData';
import {colors, fonts, radii, shadows, spacing} from '../theme';
import {PlusIcon} from './Icons';

const AVATAR_COLORS: Record<string, string> = {
  push: '#4D41D1',
  olivia: '#FF4267',
  alexander: '#0890FE',
  harper: '#52D5BA',
  emma: '#FFAF2A',
  justin: '#5655B9',
};

export const AvatarCircle: React.FC<{name: string; avatarKey?: string; size?: number}> = ({
  name,
  avatarKey = 'push',
  size = 48,
}) => {
  const bg = AVATAR_COLORS[avatarKey] ?? colors.primary;
  const initials = name
    .split(' ')
    .map(p => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{fontFamily: fonts.semiBold, fontSize: size * 0.36, color: colors.white}}>
        {initials}
      </Text>
    </View>
  );
};

interface BeneficiaryChipRowProps {
  beneficiaries: BeneficiaryItem[];
  selectedId?: string;
  onSelect: (b: BeneficiaryItem) => void;
  onAddNew: () => void;
}

/**
 * Horizontal scrollable beneficiary cards with a "+" card first.
 */
export const BeneficiaryChipRow: React.FC<BeneficiaryChipRowProps> = ({
  beneficiaries,
  selectedId,
  onSelect,
  onAddNew,
}) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.chipRow}>
    <TouchableOpacity onPress={onAddNew} activeOpacity={0.8} style={[styles.chipCard, shadows.card]}>
      <View style={styles.plusCircle}>
        <PlusIcon size={24} color={colors.white} />
      </View>
    </TouchableOpacity>

    {beneficiaries.map(b => {
      const selected = b.id === selectedId;
      return (
        <TouchableOpacity
          key={b.id}
          onPress={() => onSelect(b)}
          activeOpacity={0.85}
          style={[styles.chipCard, shadows.card, selected && styles.chipCardSelected]}>
          <AvatarCircle name={b.name} avatarKey={b.avatarKey} size={52} />
          <Text style={[styles.chipName, selected && styles.chipNameSelected]} numberOfLines={1}>
            {b.name}
          </Text>
        </TouchableOpacity>
      );
    })}
  </ScrollView>
);

interface BeneficiaryGroupedListProps {
  beneficiaries: BeneficiaryItem[];
  onPressItem: (b: BeneficiaryItem) => void;
}

const GROUP_TITLES: Record<TransferType, string> = {
  card: 'Transfer via card number',
  same_bank: 'Transfer to the same bank',
  another_bank: 'Transfer to another bank',
};

/**
 * Grouped beneficiary list (card number, same bank, another bank).
 */
export const BeneficiaryGroupedList: React.FC<BeneficiaryGroupedListProps> = ({
  beneficiaries,
  onPressItem,
}) => {
  const groups: TransferType[] = ['card', 'same_bank', 'another_bank'];

  return (
    <View>
      {groups.map(group => {
        const items = beneficiaries.filter(b => b.group === group);
        if (items.length === 0) {
          return null;
        }
        return (
          <View key={group} style={styles.groupBlock}>
            <Text style={styles.groupTitle}>{GROUP_TITLES[group]}</Text>
            <View style={[styles.groupCard, shadows.card]}>
              {items.map((item, idx) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => onPressItem(item)}
                  activeOpacity={0.75}
                  style={[styles.rowItem, idx < items.length - 1 && styles.rowDivider]}>
                  <AvatarCircle name={item.name} avatarKey={item.avatarKey} size={44} />
                  <View style={styles.rowInfo}>
                    <Text style={styles.rowName}>{item.name}</Text>
                    <Text style={styles.rowAccount}>{item.accountNumber}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  chipRow: {
    paddingVertical: spacing.sm,
    gap: 12,
  },
  chipCard: {
    width: 96,
    height: 112,
    borderRadius: radii.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  chipCardSelected: {
    backgroundColor: colors.primary,
  },
  plusCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipName: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textPrimary,
    marginTop: 8,
  },
  chipNameSelected: {
    color: colors.white,
  },
  groupBlock: {
    marginBottom: spacing.lg,
  },
  groupTitle: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  groupCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  rowInfo: {
    marginLeft: 14,
    flex: 1,
  },
  rowName: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textPrimary,
  },
  rowAccount: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
