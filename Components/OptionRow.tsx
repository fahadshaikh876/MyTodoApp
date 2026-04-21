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
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


const OptionRow = ({Title,priority , icon= "Home",color='black'}:any) => {
  const [modal, setmodal] = useState(false);
 

  const handlepicker =( picked:string)=>{

setmodal(false);

  }

  return (

      <View style= {styles.container}>
    
          <MaterialCommunityIcons  name={icon} size={32} color={color} ></MaterialCommunityIcons >

  <View style= {styles.Txt}>
          <Text style={styles.title}>{Title}</Text>
          <Text style={styles.sub}>{priority || 'select value'}</Text>
        </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
flexDirection:'row',
 backgroundColor: '#F7F3FD',
    justifyContent:'flex-start',
    alignItems:'center',
    paddingHorizontal:12,
    paddingVertical:6,
    marginVertical:8,
 //   marginHorizontal:16,   
     borderRadius:10,
     elevation:4,
  },
  Txt:{
marginHorizontal:12,
flex:1,
  },
  title:{
   color:'#9996BB',
   paddingVertical:2,
   textTransform: 'uppercase',
  },
  sub:{
    color:'black',
    fontWeight:'bold',
       paddingVertical:2,
  }

});

export default OptionRow;
