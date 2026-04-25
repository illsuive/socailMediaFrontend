import {combineReducers, configureStore} from '@reduxjs/toolkit'
import authReducer from './reducers/authSlice.js'
import postReducer from './reducers/postSlice.js'

import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage/index.js';

const persistConfig = {
    key: 'root',
    version: 1,
    storage: storage.default ? storage.default : storage,
}

const rootReducers = combineReducers({
    auth : authReducer ,
    post : postReducer 
})

const persistedReducer = persistReducer(persistConfig, rootReducers)

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
})

export default store
