import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    user : null ,
    loading : false ,
    userProfile : null ,
    error : null ,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser : (state, action) => {
            state.user = action.payload
            state.loading = false
        },
        updateUser : (state, action) => {
            state.user = {...state.user, ...action.payload}
        },
        setLoading : (state, action) => {
            state.loading = action.payload
        },
        setUserProfile : (state, action) => {
            state.userProfile = action.payload
        },
        removeUser : (state, action) => {
            state.user = null
            state.userProfile = null
        },
    }
})

export const {setLoading , setUser , setUserProfile , removeUser , updateUser} = authSlice.actions
export default authSlice.reducer