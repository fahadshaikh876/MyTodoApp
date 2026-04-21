import { NewAppScreen } from '@react-native/new-app-screen';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  Button,
  TextInput,
  Alert,
} from 'react-native';
import { useState } from 'react';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

function LoginPage({ navigation }: any) {
  const [username, setusername] = useState('');
  const [pass, setpass] = useState('');

  type Person = {
    username: string;
    password: string;
  };

  const people: { [key: string]: Person } = {
    P1: { username: 'Ali', password: '000' },
    P2: { username: 'Fahad', password: 'Admin' },
  };

  const personCheck = (user: string, pass: string) => {
    for (let p in people) {
      if (people[p].username === user && people[p].password === pass) {
        //Alert.alert('helo');
        navigation.navigate('ToDo');
        return true;
      }
    }
    Alert.alert('bye');
    return false;
  };

  return (
    <View style={styles.container}>
      <Text>Welcome to your To-Do App</Text>

      <TextInput
        value={username}
        onChangeText={setusername}
        placeholder="Enter Username e.g: John"
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      ></TextInput>
      <TextInput
        value={pass}
        onChangeText={setpass}
        placeholder="Enter Password"
        secureTextEntry={true}
        style={{ borderWidth: 1, padding: 10, margin: 10 }}
      ></TextInput>
      <Button
        title="Login"
        onPress={() => personCheck(username, pass)}
      ></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding:10,
  },
});


export default LoginPage;
