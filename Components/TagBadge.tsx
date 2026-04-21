import { NewAppScreen } from '@react-native/new-app-screen';
import {  StatusBar,  StyleSheet,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList,  ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Header from './Header';


export function TagBadge({Category='Personal' }:any) {


const [check, setche] = useState(false); 

  return (
 <View style={styles.container}>
  <Text style={styles.CategoryText}>{Category}</Text>
 </View>
  );
}

const styles = StyleSheet.create({
 container:{

  backgroundColor:'#E3DFFF',
  borderRadius:8,

  margin:2,
    paddingHorizontal:5,
  paddingVertical:2,
  alignSelf:'flex-end',
 },
 CategoryText:{
  fontSize:12,
  fontWeight:'bold',
paddingHorizontal:8,
paddingVertical:1,

  textAlign:'center',
//  color:'#9996BB',


 }

});
