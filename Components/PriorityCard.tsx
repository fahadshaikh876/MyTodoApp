
import {
  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList, ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Checkbox } from './Checkbox'
import { Item } from './Item';
import { TagBadge } from './TagBadge';


type t = {
  task:Item;
};

const PriorityCard = ({task}:t) => {
  const [check, setcheck] = useState(task.checked ?? false);
  return (
<View style={styles.container}>
  <Checkbox checked={check} onPresscheck={()=>setcheck(!check)}></Checkbox>
  <View style={styles.Title}>
<Text style={[styles.Priority,styles.txtcolor]}>⚡ High Priority</Text>
<Text style={[styles.titletxt,styles.txtcolor]}>{task.Title}</Text>
<Text style={[styles.Priority,styles.txtcolor]}>{task.Subtitle}</Text>
<Text style={[styles.Priority,styles.txtcolor, {fontWeight:'bold',}]}>{task.DueDate.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}</Text>
  </View>
  <View>
  <TagBadge></TagBadge>
  </View>
</View>
  );
};
const styles = StyleSheet.create({
  container:{
    backgroundColor:'#4361EE',
    flexDirection:'row',
//    alignItems:'flex-start',
paddingHorizontal:12,
paddingVertical:8,
margin:8,
borderRadius:12,
elevation:4,
},
Title:{
flex:1,
marginHorizontal:8,
},
titletxt:{
  fontSize:16,
  fontWeight :'bold',
  paddingVertical:8,
},
Priority:{
fontSize:12,
marginVertical:2,
},
txtcolor:{
  color:'white',

},

});
export default PriorityCard;
