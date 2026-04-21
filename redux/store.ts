import { configureStore } from "@reduxjs/toolkit";
import tasksreducer from './tasksslice'

const store = configureStore({
    reducer:{
        tasks:tasksreducer
    }
})

export default store