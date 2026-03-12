// Navigation/StackNavigation.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TodoListsScreen from '../Screen/TodoListsScreen';
import TodoDetailScreen from '../Screen/TodoDetailScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigation() {
  return (
    <Stack.Navigator initialRouteName="TodoLists">
      <Stack.Screen name="TodoLists" component={TodoListsScreen} />
      <Stack.Screen name="TodoDetail" component={TodoDetailScreen} />
    </Stack.Navigator>
  );
}
