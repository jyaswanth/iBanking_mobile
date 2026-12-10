import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton} from '../../components/AppButton';
import {AppHeader} from '../../components/AppHeader';
import {AppInput, DropdownField} from '../../components/AppInput';
import {BottomSheetPicker} from '../../components/BottomSheetPicker';
import {KeyboardAvoidingWrapper} from '../../components/KeyboardAvoidingWrapper';
import {BILL_COMPANIES, SAMPLE_BILLS} from '../../data/mockData';
import {AppStackParamList} from '../../navigation/types';
import {useAppStore} from '../../store/useAppStore';
import {colors, fonts, radii, shadows, spacing} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'BillCode'>;

export const BillCodeScreen: React.FC<Props> = ({navigation, route}) => {
  const {category} = route.params;
  const setDraft = useAppStore(s => s.setDraft);

  const needsCompany = category === 'internet' || category === 'mobile';
  const companies = needsCompany ? BILL_COMPANIES[category] : [];

  const [company, setCompany] = useState('');
  const [code, setCode] = useState('');
  const [companyPickerOpen, setCompanyPickerOpen] = useState(false);

  const isValid = code.trim().length >= 3 && (!needsCompany || company.length > 0);

  const handleCheck = () => {
    if (!isValid) {
      return;
    }
    const sample = SAMPLE_BILLS[category];
    setDraft({
      bill: {
        category,
        company: needsCompany ? company : undefined,
        code: code.trim().startsWith('#') ? code.trim() : `#${code.trim()}`,
        customerName: sample.customerName,
        address: sample.address,
        phone: sample.phone,
        fromDate: sample.fromDate,
        toDate: sample.toDate,
        fee: sample.fee,
        tax: sample.tax,
        total: sample.fee + sample.tax,
      },
    });
    navigation.navigate('BillDetails', {category});
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Pay the bill" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingWrapper contentContainerStyle={styles.content}>
        <View style={[styles.card, shadows.card]}>
          {needsCompany && (
            <DropdownField
              placeholder="Choose company"
              value={company}
              onPress={() => setCompanyPickerOpen(true)}
            />
          )}

          <AppInput
            label={`Type ${category} bill code`}
            value={code}
            onChangeText={setCode}
            placeholder="Bill code"
            keyboardType="number-pad"
          />

          <Text style={styles.helper}>
            Please enter the correct bill code to check information.
          </Text>

          <AppButton title="Check" onPress={handleCheck} disabled={!isValid} />
        </View>
      </KeyboardAvoidingWrapper>

      {needsCompany && (
        <BottomSheetPicker
          visible={companyPickerOpen}
          title="Choose company"
          selectedId={company}
          options={companies.map(c => ({id: c, label: c}))}
          onSelect={opt => setCompany(opt.label)}
          onClose={() => setCompanyPickerOpen(false)}
        />
      )}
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
  helper: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
});
