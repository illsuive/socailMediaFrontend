
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import {Provider} from 'react-redux'
import store from './redux/store.js'
import {persistStore} from 'redux-persist'
import {PersistGate} from 'redux-persist/integration/react'
import './index.css'
import App from './App.jsx'

const persistor = persistStore(store)
createRoot(document.getElementById('root')).render(
 
    <BrowserRouter>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
        <App />
        </PersistGate>
      </Provider>
    </BrowserRouter>
)
