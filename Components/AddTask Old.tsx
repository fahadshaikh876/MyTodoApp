import { NewAppScreen } from '@react-native/new-app-screen';
import {  StatusBar,  StyleSheet,  TouchableOpacity,  useColorScheme,  View,  Text,  Button,  TextInput,  ImageBackground,  Alert,  FlatList,  ListRenderItem,  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { addTask } from '../redux/actions';
import { useDispatch } from "react-redux";

function AddTask() {
  const [task, settask] = useState('');
  const dispatch = useDispatch();

    const formateddate = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const handleadd = () =>{
    if (task === '') return;

    dispatch(addTask(task));
    settask('')
   // navigation.navigate('TodoList');
  }

  return (
    <ImageBackground
      source={require('../assets/headerBG.png')}
      style={styles.header} // ✅ 30%
      resizeMode="cover"
    >
      <View style={styles.container}>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.title}>My Tasks</Text>
          <Text style={styles.datecolor}>{formateddate}</Text>
        </View>
        <View style={styles.quickadd}>
    <TextInput
      onChangeText={settask}
      placeholder="Enter your Task"
      value={task}
    ></TextInput>
              <TouchableOpacity onPress={handleadd} style={styles.submitbtn}>
                <Text style={styles.submitbtncolor}>+</Text>
              </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  
  );
}

const styles = StyleSheet.create({
  header: { height: Dimensions.get('window').height * 0.2, width: '100%' },
  container: {
    flex: 1,
   // padding: 1,
    marginVertical: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    //  backgroundColor: '#F8F9FB',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 10,
    color: '#1E1E2D',
  },
  datecolor: {
    color: '#7A7A8C',
    fontSize: 16,
    fontWeight: 'bold',
  },

  quickadd: {
    height: 40,
    width: '90%',
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 20,
    marginTop: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
  },

  submitbtn: {
    backgroundColor: 'orange',
    borderRadius: 20,
    marginRight: 15,
    width: 35,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitbtncolor: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
});


export default AddTask;
