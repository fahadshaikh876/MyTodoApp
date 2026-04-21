
import {  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme, View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList,  ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';

export const Checkbox = ({ checked = false, onPresscheck }: any) => {
  return (
    <Pressable onPress={onPresscheck}>
      <View
        style={[
          styles.checkbox,
          { backgroundColor: checked ? 'lightgreen' : 'white' },
        ]}
      ></View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'blue',
  },
});

