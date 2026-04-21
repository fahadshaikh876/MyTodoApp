import {
  StatusBar,
  StyleSheet,
  Pressable,
  TouchableOpacity,
  useColorScheme,
  View,
  Text,
  Button,
  TextInput,
  ImageBackground,
  Alert,
  FlatList,
  ListRenderItem,
  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Checkbox } from './Checkbox';
import { Item } from './Item';
import { TagBadge } from './TagBadge';
import SectionHeader from './SectionHeader ';
import PriorityCard from './PriorityCard';
import TaskRow from './TaskRow';



const Header = () => {

  return (

      <View style= {styles.container}>

    </View>
  );
};
const styles = StyleSheet.create({
  container: {

  },
 
  

});

export default Header;
