import {
  StatusBar,  StyleSheet,  Pressable,  TouchableOpacity,  useColorScheme,
  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList,  ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { Item } from './Item';
import SectionHeader from './SectionHeader ';
import PriorityCard from './PriorityCard';
import TaskRow from './TaskRow';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector } from 'react-redux';



const data: Item[] = [
    {
      id:'87',
    Title: 'New Task',
    Subtitle: 'testing 9',
DueDate: new Date(new Date().setDate(new Date().getDate() - 1)),
    Tag: 'IT',
    checked: false,
    Priority: false,
  }, 
];
const isToday = (date: Date) => {
  const today = new Date();

  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

const InboxScreen = () => {
  const [search, setsearch] = useState('');
  const tasks = useSelector((state:any)=> state.tasks)


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headertxt}>Inbox</Text>
        <TouchableOpacity onPress={() => console.log('Pressed')}>
<MaterialCommunityIcons  name="logout" size={28} color="#000"   />    
        </TouchableOpacity> 
      </View>

      <TouchableOpacity
        onPress={() => console.log('Pressed')}
        style={[
          { flexDirection: 'row', alignItems: 'center' },
          styles.searchbar,
        ]}
      >
<MaterialCommunityIcons  
  name="magnify" 
  size={28} 
  color="#000" 
  style={{ paddingHorizontal: 12 }} 
/>
        <TextInput
          value={search}
          onChangeText={setsearch}
          placeholder="Search task..."
        ></TextInput>
      </TouchableOpacity>

      <SectionHeader TaskCount={3}></SectionHeader>
      <View style={styles.flatlistcard}>
      <FlatList 
  data={tasks}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) =>
    isToday(item.DueDate) ? (
      item.Priority ? (
        <PriorityCard task={item} />
      ) : (
        <TaskRow task={item} />
      )
    ) : null
  }
/>
      </View>
      <SectionHeader Title="Upcoming" TaskCount={2}></SectionHeader>
      <View style={[styles.flatlistcard,{paddingBottom:80,}]}>
  <FlatList  
  data={tasks}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) =>
    !isToday(item.DueDate) ? (
      item.Priority ? (
        <PriorityCard task={item} />
      ) : (
        <TaskRow task={item} />
      )
    ) : null
  }
/>
      </View>


 
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F3FD',
  },
  flatlistcard: {
   maxHeight:'36%',
    borderRadius: 8,
    marginHorizontal: 4,
    
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
    paddingHorizontal: 12,
  },
  headertxt: {
    fontSize: 32,
    color: 'blue',
    fontWeight: 'bold',
  },
  searchbar: {
    backgroundColor: '#FFFFFF',
    //  borderWidth:2,
    marginVertical: 4,
    marginHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  fab: {
    backgroundColor: '#4361EE',
    position: 'absolute',
    height: 48,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    bottom: 8,
    right: 12,
  },
  fabtxt: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 28,
  },
});

export default InboxScreen;
