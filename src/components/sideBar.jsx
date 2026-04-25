import { 
    UserCircle, 
    Sparkles, 
    Users, 
    LayoutDashboard, 
    Store, 
    Clapperboard,
    ChevronRight,
    Group,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import '../css/componentCss/sideBar.css';
import { useSelector } from 'react-redux';

const SideBar = () => {
    const { user } = useSelector((state) => state.auth);
    const name = `${user.firstName} ${user.lastName}` || 'Profile'
    const sideLinks = [
        { label: name , icon: UserCircle, route: `/profile/${user._id}` },
        { label: "Meta AI", icon: Sparkles, route: 'https://www.meta.ai/' },
        // { label: "Friends", icon: Users, route: '/friends' },
        // { label: "Professional Dashboard", icon: LayoutDashboard, route: '/dashboard' },
        // { label: "Groups", icon: Group, route: '/groups' },
        // { label: "Marketplace", icon: Store, route: '/shop' },
        // { label: "Reels", icon: Clapperboard, route: '/reels' },
    ];

    return (
        <aside className="sidebar-container">
            <div className="sidebar-wrapper">
                <nav className="sidebar-nav">
                    {sideLinks.map((link, index) => {
                        
                        // FIX: We must assign the icon to a capitalized variable 
                        // so React recognizes it as a component.
                        const IconComponent = link.icon || UserCircle;
                        
                        return (
                            <NavLink 
                                key={index}
                                to={link.route || '/'} 
                                className={({ isActive }) => 
                                    isActive ? "sidebar-link active" : "sidebar-link"
                                }
                            >
                                <div className="link-content">
                                    <IconComponent size={22} strokeWidth={2} />
                                    <span className="link-label">{link.label}</span>
                                </div>
                                <ChevronRight size={14} className="arrow-icon" />
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="sidebar-footer">
                    <p>© 2026 MoonMedia</p>
                </div>
            </div>
        </aside>
    );
};

export default SideBar;