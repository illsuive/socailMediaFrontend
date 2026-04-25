import '../css/componentCss/header.css'
import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'sonner'
import { useSelector, useDispatch } from 'react-redux'
import { removeUser } from '../redux/reducers/authSlice.js'
import axios from 'axios';
import {
  Moon, Search, Home, UserPlus, Clapperboard,
  ShoppingBag, Bell, Settings, User, LogOut,
  UserCircle, Menu, X, Sun, LogIn
} from 'lucide-react';

const Header = () => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [lightMode, setLightMode] = useState(localStorage.getItem('lightMode') === 'true' || false);

  const allNavLinks = [
    { to: "/", icon: Home, label: "Home" },
    // { to: "/friends", icon: UserPlus, label: "Requests" },
    // { to: "/reels", icon: Clapperboard, label: "Reels" },
    // { to: "/shop", icon: ShoppingBag, label: "Shop" }
  ];

  const handleLogout = async () => {
    try {
      if (!user) return toast.error("You are not logged in!");
      const res = await axios.get(`${import.meta.env.VITE_URL}/user/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(removeUser());
        toast.success(res.data.message);
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const profileDropdownLinks = user
    ? [
      { label: "My Profile", icon: UserCircle, path: `/profile/${user._id}`, action: null },
      { label: "Settings", icon: Settings, path: `/settings/${user._id}`, action: null },
      { label: "Logout", icon: LogOut, path: null, action: handleLogout, isDanger: true }
    ]
    : [
      { label: "Login", icon: LogIn, path: "/login", action: null },
      { label: "Register", icon: UserPlus, path: "/register", action: null }
    ];

  const closeAllOverlays = () => {
    setIsProfileOpen(false);
    setIsMobileNavOpen(false);
    setIsSearchOpen(false);
  };

  const handleLightMode = () => {
    const nextMode = !lightMode;
    setLightMode(nextMode);
    localStorage.setItem('lightMode', String(nextMode));
  };

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', lightMode);
  }, [lightMode]);

  return (
    <header className="main-header">
      <div className="header-inner">

        {/* LOGO SECTION */}
        {!isSearchOpen && (
          <div className="logo-section">
            <Link to="/" onClick={closeAllOverlays} className="logo-link">
              <Moon size={28} fill="currentColor" />
              <h1 className="logo-text">MoonMedia</h1>
            </Link>
          </div>
        )}

        {/* SEARCH BAR */}
        <div className={`search-wrapper ${isSearchOpen ? 'mobile-active' : ''}`}>
          <div className="search-input-container">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              autoFocus={isSearchOpen}
              placeholder="Search the orbit..."
              className="search-input"
            />
          </div>
          {isSearchOpen && (
            <button onClick={() => setIsSearchOpen(false)} className="close-search-btn">
              <X size={22} />
            </button>
          )}
        </div>

        {/* DESKTOP NAVIGATION */}
        {!isSearchOpen && (
          <nav className="desktop-nav">
            {allNavLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeAllOverlays}
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                <item.icon size={22} />
              </NavLink>
            ))}
          </nav>
        )}

        {/* ACTION BUTTONS */}
        {!isSearchOpen && (
          <div className="actions-group">
            <button className="mobile-search-trigger" onClick={() => setIsSearchOpen(true)}>
              <Search size={22} />
            </button>

            <button onClick={handleLightMode} className="theme-toggle">
              {lightMode ? <Sun size={22} /> : <Moon size={22} />}
            </button>

            <button className="notif-btn">
              <Bell size={22} />
              <span className="notif-badge"></span>
            </button>

            <div className="profile-container">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="profile-trigger"
              >
                {user?.profilePicture ? (
                  <img src={user.profilePicture} alt="User" className="avatar-img" />
                ) : (
                  <User size={20} />
                )}
              </button>

              {isProfileOpen && (
                <div className="dropdown-menu shadow-orbit">
                  <div className="dropdown-header">
                    <p>Orbit Control</p>
                  </div>

                  {profileDropdownLinks.map((link, index) => (
                    <div key={index}>
                      {link.isDanger && <div className="dropdown-divider" />}
                      <button
                        onClick={() => {
                          if (link.action) {
                            link.action();
                          } else if (link.path) {
                            navigate(link.path);
                          }
                          setIsProfileOpen(false);
                        }}
                        className={`dropdown-item ${link.isDanger ? 'danger' : ''}`}
                      >
                        <link.icon size={18} />
                        <span>{link.label}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="mobile-menu-trigger" onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}>
              {isMobileNavOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        )}
      </div>

      {/* MOBILE NAVIGATION OVERLAY */}
      {isMobileNavOpen && (
        <div className="mobile-overlay animate-slide-down">
          <div className="mobile-nav-links">
            {allNavLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeAllOverlays}
                className="mobile-nav-item"
              >
                <item.icon size={26} /> {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mobile-footer">
            {user ? (
              <button onClick={handleLogout} className="mobile-logout-btn">
                <LogOut size={24} /> <span>Logout</span>
              </button>
            ) : (
              <button onClick={
                () => {
                  navigate('/login')
                  setIsMobileNavOpen(!isMobileNavOpen)
                }} className="mobile-login-btn">
                <LogIn size={24} /> <span>Login to Orbit</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;