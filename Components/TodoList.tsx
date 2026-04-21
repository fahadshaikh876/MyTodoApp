import { NewAppScreen } from '@react-native/new-app-screen';
import {  StatusBar,ScrollView,
  StyleSheet,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  Alert,  FlatList,  ListRenderItem,
} from 'react-native';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import AddTask from './AddTask Old';

function TodoList({ navigation }: any) {
  const tasks = useSelector((stat: any) => stat.tasks);

  type TaskType = {
    id: number;
    task: string;
  };

  // const [myList, setMyList] = useState<TaskType[]>([
  //   { id: 1, task: 'office' },
  //   { id: 2, task: 'cooking' },
  //   { id: 3, task: 'Learn' },
  // ]);

  const renderitems = ({ item }: { item: TaskType }) => (
    <Text style={styles.taskText}>{item.task}</Text>
  );

  const AddTaskfun = () => {
//    navigation.navigate('AddTask');
  };

  return (

    <View style={styles.container}>
    
        <AddTask />
        <FlatList
          data={tasks}
          renderItem={renderitems}
          keyExtractor={item => item.id.toString()}
          ListHeaderComponent={<Text style={styles.title}>Your Tasks</Text>}
        ></FlatList>
        {/* <TouchableOpacity onPress={AddTaskfun} style={styles.btn}>
          <Text style={styles.btntext}>+</Text>
        </TouchableOpacity> */}
      </View>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  taskitems: {
    
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginVertical: 5,
    marginHorizontal:12,
    borderWidth: 1,
    borderRadius: 8,
// 
    shadowColor: 'blue',
    shadowOpacity:0.1,
    shadowRadius:5,
    shadowOffset:{width:0,height:2},
  elevation:3 , },

  taskText: {
    fontSize: 16, color: "#333",
  },

  btn: {
   
    backgroundColor: 'black',
    padding: 2,
    borderRadius: 10,
  },
  btntext:{ color: '#ffffff',},
});

export default TodoList;
