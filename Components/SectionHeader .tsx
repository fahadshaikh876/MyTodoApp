
import {
  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList, ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { TagBadge } from './TagBadge';

const SectionHeader = ({Title='Today', TaskCount=0}:any) => {
  
  return (

  <View style={styles.container}>
    <Text style={styles.Title}>{Title}</Text>
    <TagBadge Category={TaskCount+' Task'} ></TagBadge>
  </View>
  );
};
const styles = StyleSheet.create({
  container: {
 //   backgroundColor:'white',
    flexDirection:'row',
    justifyContent:'space-between',
   // margin:8,
  //  borderRadius:4,
    alignItems:'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  Title: {
    fontSize:20,
    fontWeight:'bold',
  },
});
export default SectionHeader;
