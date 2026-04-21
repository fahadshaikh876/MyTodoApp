import {
  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme,Modal,
  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList,  ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { Item } from './Item';



const SelectModal = ({visible=false, onClose, onSelect}:any) => {

return(
    <Modal visible={visible} transparent= {true} animationType='slide'>
<Text>Select your choice</Text>
<TouchableOpacity onPress={()=>{
    onSelect(true)
    onClose()
}} >
<Text>High</Text>
</TouchableOpacity>
<TouchableOpacity onPress={()=>{
    onSelect(false)
    onClose()
}} >
<Text>Low</Text>
</TouchableOpacity>
</Modal>
);

}

export default SelectModal;