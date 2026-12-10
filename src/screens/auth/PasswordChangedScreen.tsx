import React from 'react';
import {CommonActions} from '@react-navigation/native';
import {SuccessScreenTemplate} from '../../components/SuccessScreenTemplate';
import {useAppStore} from '../../store/useAppStore';

interface PasswordChangedScreenProps {
  navigation: any;
  route: {params?: {fromSettings?: boolean}};
}

export const PasswordChangedScreen: React.FC<PasswordChangedScreenProps> = ({navigation, route}) => {
  const signOut = useAppStore(s => s.signOut);
  const fromSettings = route.params?.fromSettings ?? false;

  const handleOk = () => {
    if (fromSettings) {
      signOut();
      return;
    }
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'SignIn'}],
      }),
    );
  };

  return (
    <SuccessScreenTemplate
      illustration="shield"
      title="Change password successfully!"
      message="You have successfully changed your password. Please use the new password when signing in."
      buttonTitle="Ok"
      onConfirm={handleOk}
      onBack={() => navigation.goBack()}
    />
  );
};
