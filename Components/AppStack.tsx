import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginPage from './LoginPage';
import TodoList from './TodoList';
import AddTask from './AddTask Old';

const Stack = createNativeStackNavigator();
function Appstack() {
  return (
    <Stack.Navigator initialRouteName='Login' screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginPage}></Stack.Screen>
      <Stack.Screen name="ToDo" component={TodoList}></Stack.Screen>
      <Stack.Screen name='AddTask' component={AddTask}></Stack.Screen>
    </Stack.Navigator>
  );
}
export default Appstack;