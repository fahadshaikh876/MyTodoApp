
import {
  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList, ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Checkbox } from './Checkbox'
import { Item } from './Item';
import { TagBadge } from './TagBadge';



type t={
  task:Item;
};

const TaskRow = ({task}:t) => {
  const [check, setcheck] = useState(task.checked ?? false);
  return (
<View style={styles.container}>
 
<Checkbox checked={check} onPresscheck={()=>setcheck(!check)} ></Checkbox>

 <View style={styles.txt}>
<Text style={styles.Title}>{task.Title}</Text>
<Text style={styles.subtitle}>{task.Subtitle}</Text>
<Text style={[styles.subtitle,{fontWeight:'bold',} ]}>{task.DueDate.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}</Text>
</View>
<View>
  <TagBadge Category={task.Tag}/>
</View>
</View>
  );
};
const styles = StyleSheet.create({
  container:{
      elevation:4,
    flexDirection:'row',
    backgroundColor:'#FFFFFF',
    borderRadius:12,
paddingHorizontal:12,
paddingVertical:8,
margin:8,
alignItems:'center',
  },
  txt:{
    flex:1,
    marginHorizontal:10,
  },
  Title: {
    fontSize:18,
  },
  subtitle:{
    fontSize:12,
    color:'gray',
  },

});
export default TaskRow;
