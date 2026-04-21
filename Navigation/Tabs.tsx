import Header from '../Components/Header';
import { Item } from '../Components/Item';
import TaskRow from '../Components/TaskRow';
import LoginPage from '../Components/LoginPage';
import InboxScreen from '../Components/InboxScreen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList,  ListRenderItem,  Dimensions,  Modal,} from 'react-native';
import { AddTask } from '../Components/AddTask';

const Tab = createBottomTabNavigator();

const Tabs = ({ openModal }: { openModal: () => void }) => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.container,
      }}
    >
      <Tab.Screen
        name="Home"
        component={InboxScreen}
        options={{
          tabBarIcon: () => {
            return <MaterialCommunityIcons name="home" size={28} />;
          },
        }}
      ></Tab.Screen>

      <Tab.Screen
        name="+"
        component={InboxScreen}
        options={{
          tabBarButton: () => {
            
            return (<View style={{alignItems:'center'}}>
              <TouchableOpacity style={styles.fab} onPress={() => openModal()}>
                <Text style={styles.fabtxt}>+</Text>
              </TouchableOpacity>
              </View>
            );
          },
        }}
      ></Tab.Screen>

      {/* <Tab.Screen name="Login" component={LoginPage}></Tab.Screen> */}
      <Tab.Screen name="Setting" component={Header} options={{tabBarIcon: ()=>{
        return (<MaterialCommunityIcons name="cog-outline" size={28}></MaterialCommunityIcons>)
      }}}></Tab.Screen>
      
    </Tab.Navigator>
  );
};
export default Tabs;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    elevation: 10,
    margin: 10,
    borderRadius: 15,


  },
  fab: {
    backgroundColor: '#4361EE',
  //  position: 'absolute',
    height: 48,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    bottom: 8,
  
  },
  fabtxt: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 28,
  },
});
