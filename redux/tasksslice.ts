import { createSlice } from '@reduxjs/toolkit'
import { Item } from '../Components/Item'

const initialState: Item[] = [
  {
    id: '1', 
    Title: 'New Task',
    Subtitle: 'testing 9',
    DueDate: new Date(),
    Tag: 'IT',
    checked: false,
    Priority: true,
  },
    {
    id: '1', 
    Title: 'New Task',
    Subtitle: 'testing 9',
    DueDate: new Date(new Date().setDate(new Date().getDate() -1)),
    Tag: 'IT',
    checked: false,
    Priority: false,
  },
]

const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: (state,action)=>{
            state.push(action.payload)
        },
        toggleTask:(state,action) =>{
            const task = state.find(t=>t.id ===action.payload )
            if (task) task.checked = !task.checked
        },
    }
    
})

export const {addTask, toggleTask} = taskSlice.actions
export default taskSlice.reducer