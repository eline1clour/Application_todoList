import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { TokenContext } from '../Context/Context';
import HomeScreen from '../Screen/HomeScreen';
import SignOutScreen from '../Screen/SignOutScreen';
import SignInScreen from '../Screen/SignInScreen';
import SignUpScreen from '../Screen/SignUpScreen';
import StackNavigation from './StackNavigation';  

const Tab = createBottomTabNavigator();

export default function Navigation() {
  const [token] = useContext(TokenContext);  

  return (
    <NavigationContainer>
      {token == null ? (
        <Tab.Navigator>
          <Tab.Screen name="SignIn" component={SignInScreen} />
          <Tab.Screen name="SignUp" component={SignUpScreen} />
        </Tab.Navigator>
      ) : (
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="TodoLists" component={StackNavigation} />
          <Tab.Screen name="SignOut" component={SignOutScreen} />
        </Tab.Navigator>
      )}
    </NavigationContainer>
  );
}
