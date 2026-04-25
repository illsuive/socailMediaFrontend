import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toaster } from 'sonner';
import { Route, Routes } from 'react-router-dom';
import './App.css';

import ProtectedRoute from './components/protectedRoute.jsx';
import Header from './components/header.jsx';
import SideBar from './components/sideBar.jsx';
import SponserSideBar from './components/sponserSideBar.jsx';

import HomePage from './screens/home.jsx';
import LoginPage from './screens/login.jsx';
import SignupPage from './screens/signup.jsx';
import FriendsPage from './screens/friends.jsx';
import ProfilePage from './screens/profile.jsx';
import SettingScreen from './screens/setting.jsx';
import ForgotPassword from './screens/forgotP.jsx'
import ReelScreen from './screens/reels.jsx';
import ShopScreen from './screens/shop.jsx';

// export default App;

function App() {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  const showLayout = user && !isAuthPage;

return (
    <div className="app-container">
      <Header />
      
      <Toaster position="bottom-right" richColors closeButton />

      {/* Main layout wrapper */}
      <div className="layout-wrapper has-header">
        
        {/* LEFT SIDEBAR */}
        {showLayout && (
          <aside className="sidebar-left">
            <SideBar />
          </aside>
        )}

        {/* MAIN FEED AREA */}
        <main className={showLayout ? "main-content with-sidebars" : "main-content full-width"}>
          <div className={!isAuthPage ? "feed-container" : "auth-container"}>
            <Routes>
              <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
              <Route path="/friends" element={<ProtectedRoute><FriendsPage /></ProtectedRoute>} />
              <Route path="/reels" element={<ProtectedRoute><ReelScreen /></ProtectedRoute>} />
              <Route path="/shop" element={<ProtectedRoute><ShopScreen /></ProtectedRoute>} />

              {/* Authentication Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path='/profile/:id' element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path='/settings/:id' element={<ProtectedRoute><SettingScreen /></ProtectedRoute>} />
              
            </Routes>
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        {showLayout && (
          <aside className="sidebar-right">
            <SponserSideBar />
          </aside>
        )}
      </div>
    </div>
  );
}

export default App;