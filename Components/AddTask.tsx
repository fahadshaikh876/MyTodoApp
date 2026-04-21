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
  Modal,
} from 'react-native';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Checkbox } from './Checkbox';
import { Item } from './Item';
import { TagBadge } from './TagBadge';
import SectionHeader from './SectionHeader ';
import PriorityCard from './PriorityCard';
import TaskRow from './TaskRow';
import OptionRow from './OptionRow';
import { addTask } from '../redux/tasksslice';
import SelectModal from './PriorityPicker';
import { Value } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';

export const AddTask = ({ visible = false, onClose }: any) => {
  const [title, settitle] = useState('');
  const [subtitle, setsubtitle] = useState('');
  const [priority, setpriority] = useState(false);
  const dispatch = useDispatch();
  const [SelectModalvisible, setSelectModalvisible] =useState(false);

  const handleaddtask = () => {
    dispatch(
      addTask({
        id: Date.now().toString(),
        Title: title,
        Subtitle: subtitle,
        Tag: 'IT',
        checked: false,
        DueDate: new Date(new Date().setDate(new Date().getDate() - 1)),
        Priority: priority,
      }),
    );
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      statusBarTranslucent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.box}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Create New Task</Text>
              <Text>Design Your Product Flow</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                handleaddtask();
                onClose();
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  paddingHorizontal: 4,
                }}
              >
                x
              </Text>
            </TouchableOpacity>
          </View>
          <TextInput
            multiline={true}
            style={styles.titleinput}
            placeholder="What Needs To Be Done?"
            onChangeText={settitle}
          ></TextInput>
          <TextInput
            style={styles.descriptoninput}
            placeholder="Description"
            onChangeText={setsubtitle}
          ></TextInput>
          <View style={styles.divider}></View>
          <TouchableOpacity onPress={()=>setSelectModalvisible(true)    
            
               }>
          <OptionRow
            Title="due date"
            priority= {priority ? 'High' : 'Low'}
            Subtitle="Today"
            icon="calendar-blank"
            color="blue"
          ></OptionRow>
          </TouchableOpacity>
           <TouchableOpacity >
          <OptionRow
            Title="priority"
            icon="flash-alert-outline"
            color="red"
          ></OptionRow>
          </TouchableOpacity>
          <OptionRow
            Title="category"
            icon="shape-outline"
            color="purple"
          ></OptionRow>
          <View style={styles.button}>
            <TouchableOpacity
              onPress={() => {
                handleaddtask();
                onClose();
              }}
            >
              <Text style={styles.buttontxt}>{'Add Task =>'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <SelectModal visible={SelectModalvisible} onClose={()=> setSelectModalvisible(false)}
        onSelect={(value:string) =>{
          setpriority(value)
        }}
        ></SelectModal>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

    // backgroundColor:'purple',
    justifyContent: 'center',
    //     alignItems:'center',
  },
  box: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    borderRadius: 12,

    margin: 10,
  },
  header: {
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleinput: {
    height: 80,
    fontSize: 24,
    fontWeight: 'bold',
    backgroundColor: '#F7F3FD', // light grey
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    elevation: 4,
  },
  descriptoninput: {
    backgroundColor: '#F7F3FD', // light grey
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 4,
  },
  divider: {
    height: 1,
    borderWidth: 1,
  },
  button: {
    backgroundColor: 'blue',
    width: '38%',
    alignSelf: 'flex-end',
    height: '10%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginVertical: 4,
  },
  buttontxt: {
    color: 'white',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 4,
  },
});
