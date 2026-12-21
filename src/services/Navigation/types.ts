import type { NavigatorScreenParams } from '@react-navigation/native';
import StaticVariables from '../../preference/StaticVariables';

export type MainTabParamList = {
  [StaticVariables.PAGE_HOME]: undefined;
  [StaticVariables.PAGE_INSPECTIONS]: undefined;
  [StaticVariables.PAGE_PROFILE]: undefined;
};

export type RootStackParamList = {
  [StaticVariables.PAGE_LOGIN]: undefined;
  [StaticVariables.PAGE_MAIN_TABS]:
    | NavigatorScreenParams<MainTabParamList>
    | undefined;
};
