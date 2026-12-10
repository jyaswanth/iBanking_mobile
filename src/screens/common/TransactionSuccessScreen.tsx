import React from 'react';
import {CommonActions} from '@react-navigation/native';
import {StyleSheet, Text} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SuccessScreenTemplate} from '../../components/SuccessScreenTemplate';
import {AppStackParamList} from '../../navigation/types';
import {colors, fonts} from '../../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'TransactionSuccess'>;

export const TransactionSuccessScreen: React.FC<Props> = ({navigation, route}) => {
  const {headerTitle, title, message, highlightAmount, highlightRecipient} = route.params;

  const handleConfirm = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'MainTabs'}],
      }),
    );
  };

  const renderMessage = () => {
    if (highlightAmount && highlightRecipient) {
      return (
        <Text>
          You have successfully transferred{' '}
          <Text style={styles.amount}>{highlightAmount}</Text> to{' '}
          <Text style={styles.recipient}>{highlightRecipient}</Text>!
        </Text>
      );
    }
    return message;
  };

  return (
    <SuccessScreenTemplate
      headerTitle={headerTitle ?? ''}
      title={title}
      message={renderMessage()}
      buttonTitle="Confirm"
      illustration="transaction"
      onConfirm={handleConfirm}
      onBack={handleConfirm}
    />
  );
};

const styles = StyleSheet.create({
  amount: {
    fontFamily: fonts.semiBold,
    color: colors.coral,
  },
  recipient: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
  },
});
