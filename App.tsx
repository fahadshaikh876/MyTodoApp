import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Appstack from './Components/AppStack';
import { StyleSheet } from 'react-native';
import store from './redux/store';
import Header from './Components/Header';
import { Item } from './Components/Item';
import Tabs from './Navigation/Tabs';
import { AddTask } from './Components/AddTask';

const Tab = createBottomTabNavigator();

function App() {
  const [newtask, setnewtask] = useState(false);

  
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
     <Tabs openModal={()=>setnewtask(true)}></Tabs>
        </NavigationContainer>
        

              <AddTask visible ={newtask} onClose={() => setnewtask(false)} />
      </SafeAreaProvider>
    </Provider>
    
  );
}

// function AppContent() {        // <AppContent />
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
