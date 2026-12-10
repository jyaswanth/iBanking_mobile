import React, {useMemo, useState} from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colors, fonts, radii, spacing} from '../theme';
import {CheckIcon, CloseIcon, SearchIcon} from './Icons';

export interface PickerOption {
  id: string;
  label: string;
  subtitle?: string;
}

interface BottomSheetPickerProps {
  visible: boolean;
  title: string;
  options: PickerOption[];
  selectedId?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  onSelect: (option: PickerOption) => void;
  onClose: () => void;
}

/**
 * Reusable single-select bottom sheet modal with optional search and checkmark.
 */
export const BottomSheetPicker: React.FC<BottomSheetPickerProps> = ({
  visible,
  title,
  options,
  selectedId,
  searchable = false,
  searchPlaceholder = 'Search',
  onSelect,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return options;
    }
    return options.filter(o => o.label.toLowerCase().includes(q) || o.subtitle?.toLowerCase().includes(q));
  }, [options, query]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const handleSelect = (item: PickerOption) => {
    setQuery('');
    onSelect(item);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={[styles.sheet, {paddingBottom: Math.max(insets.bottom, 20)}]}>
              <View style={styles.header}>
                <View style={styles.headerSpacer} />
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity onPress={handleClose} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                  <CloseIcon size={22} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              {searchable && (
                <View style={styles.searchBox}>
                  <SearchIcon size={18} color={colors.textSecondary} />
                  <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder={searchPlaceholder}
                    placeholderTextColor={colors.textMuted}
                    style={styles.searchInput}
                  />
                </View>
              )}

              <FlatList
                data={filtered}
                keyExtractor={item => item.id}
                keyboardShouldPersistTaps="handled"
                style={styles.list}
                renderItem={({item}) => {
                  const isSelected = item.id === selectedId;
                  return (
                    <TouchableOpacity
                      onPress={() => handleSelect(item)}
                      style={styles.row}
                      activeOpacity={0.7}>
                      <View style={styles.rowTextWrap}>
                        <Text style={[styles.rowLabel, isSelected && styles.rowLabelSelected]}>
                          {item.label}
                        </Text>
                        {item.subtitle ? (
                          <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                        ) : null}
                      </View>
                      {isSelected ? <CheckIcon size={20} color={colors.primary} /> : null}
                    </TouchableOpacity>
                  );
                }}
                ListEmptyComponent={<Text style={styles.emptyText}>No matching items</Text>}
              />
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    maxHeight: '72%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerSpacer: {
    width: 22,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  searchBox: {
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  list: {
    flexGrow: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  rowTextWrap: {
    flex: 1,
    paddingRight: 10,
  },
  rowLabel: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.textSecondary,
  },
  rowLabelSelected: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
  },
  rowSubtitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
