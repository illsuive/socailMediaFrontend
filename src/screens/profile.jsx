import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { setUser, setUserProfile } from '../redux/reducers/authSlice.js';
import { toast } from 'sonner';
import {
    Grid, Users, Image as ImageIcon, Settings
} from 'lucide-react';

import AboutComponent from '../components/about.jsx';
import PostComponent from '../components/post.jsx';
import FriendComponent from '../components/friends.jsx';
import PhotoComponent from '../components/photos.jsx';
import ProfileImgView from '../components/profileView.jsx';

import '../css/screenCss/profile.css';

const ProfilePage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const [activeTab, setActiveTab] = useState('post');

    // Refs for file uploads managed by ProfileImgView
    const profileInputRef = useRef(null);
    const coverInputRef = useRef(null);

    const userLinks = [
        { name: 'post', label: 'Timeline', icon: <Grid size={18} /> },
        { name: 'about', label: 'About', icon: <Settings size={18} /> },
        // { name: 'friends', label: 'Friends', icon: <Users size={18} /> },
        { name: 'photos', label: 'Photos', icon: <ImageIcon size={18} /> },
    ];

    const fetchUserDetails = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_URL}/user/profile/${id}`, {
                withCredentials: true
            });
            if (res.data.success) {
                // Dispatching both the user object and the nested bio
                dispatch(setUser(res.data.user));
                dispatch(setUserProfile(res.data.user.bio));
            }
        } catch (error) {
            console.error("Fetch Error:", error);
        }
    };

    const handlePhotoUpload = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        if (type === 'cover') {
            formData.append('coverPhoto', file);
        } else {
            formData.append('profilePhoto', file);
        }

        let endpoint = `${import.meta.env.VITE_URL}/user/update/profilePhoto`;
        if (type === 'cover') {
            endpoint = `${import.meta.env.VITE_URL}/user/update/coverPhoto`;
        }

        try {
            const res = await axios.put(endpoint, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true
            });

            if (res.data.success) {
                dispatch(setUser(res.data.user));
                if (profileInputRef.current) profileInputRef.current.value = "";
                if (coverInputRef.current) coverInputRef.current.value = "";
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Upload failed");
        }
    };

    useEffect(() => {
        fetchUserDetails();
    }, [id]);

    return (
        <div className="moon-profile-root">

            <input
                type="file"
                ref={profileInputRef}
                hidden
                onChange={(e) => handlePhotoUpload(e, 'profile')}
            />
            <input
                type="file"
                ref={coverInputRef}
                hidden
                onChange={(e) => handlePhotoUpload(e, 'cover')}
            />

            <header className="moon-profile-header">
                {/* Image Section: Displays Cover, Avatar, Name, and Stats */}
                <ProfileImgView
                    user={user}
                    profileInputRef={profileInputRef}
                    coverInputRef={coverInputRef}
                />

                {/* Navigation Bar */}
                <nav className="moon-profile-nav">
                    <div className="nav-container-centered">
                        {userLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => setActiveTab(link.name)}
                                className={activeTab === link.name ? "nav-item-active" : "nav-item"}
                            >
                                {link.icon}
                                <span>{link.label}</span>
                            </button>
                        ))}
                    </div>
                </nav>
            </header>

            <main className="moon-profile-content">
                <div className="centered-viewport">
                    {/* Conditional Rendering of Tabs */}
                    {activeTab === 'post' && <PostComponent />}
                    {activeTab === 'about' && <AboutComponent />}
                    {/* {activeTab === 'friends' && <FriendComponent user={user} />} */}
                    {activeTab === 'photos' && <PhotoComponent />}
                </div>
            </main>
        </div>
    );
};

export default ProfilePage;