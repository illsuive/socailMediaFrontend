import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    allPost: [] ,
    adminId : null ,
    loading : false ,
    error : null ,
    userPost : [] ,
}

const PostSlice = createSlice({
    name: 'post',
    initialState,
    reducers: {
        setAllPost : (state, action) => {
            state.allPost = action.payload
        },
        setAdminId : (state, action) => {
            state.adminId = action.payload
        },
        setLoading : (state, action) => {
            state.loading = action.payload
        },
        setUserPost : (state, action) => {
            state.userPost = action.payload
        },
    }
})

export const {setAllPost , setAdminId , setLoading , setUserPost} = PostSlice.actions
export default PostSlice.reducer