import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk('fetchtodos', async(_, {rejectWithValue})=>{
    try{
        const data = await fetch("https://jsonplaceholder.typicode.com/todos");
        return await data.json();

    }catch{

        rejectWithValue:{
            message:"something wrong"
        }

    }
})

export const todoSlice = createSlice({
    name:"todos",
    initialState:{
        isLoading:false,
        todo:[],
        error:null
    },

    extraReducers: (builder)=>{
        builder.addCase(fetchTodos.pending, (state, action)=>{
            state.isLoading=true
        })
        builder.addCase(fetchTodos.fulfilled, (state, action)=>{
            state.isLoading=false,
            state.todo=action.payload
        })
        builder.addCase(fetchTodos.rejected, (state, action)=>{
            state.isLoading=false,
            state.error= action.payload? action.payload.message:"404 not found"
        })
    }


    
    
})


export default todoSlice.reducer;