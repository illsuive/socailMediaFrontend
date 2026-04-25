import '../css/componentCss/about.css'
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
    User, MapPin, Briefcase, GraduationCap, 
    Heart, Phone, Home, AlignLeft 
} from 'lucide-react';
import { setUserProfile } from '../redux/reducers/authSlice.js';
import axios from 'axios';
import { toast } from 'sonner';

const AboutComponent = () => {
    const dispatch = useDispatch();
    const { userProfile } = useSelector((state) => state.auth);

    // Logic: Initialize state with Redux data
    const [userData, setUserData] = useState({
        bioText: "",
        education: "",
        homeTown: "",
        liveIn: "",
        phone: "",
        relationship: "",
        workPlace: ""
    });

    // Sync local state when userProfile loads or changes
    useEffect(() => {
        if (userProfile) {
            setUserData({
                bioText: userProfile.bioText || "",
                education: userProfile.education || "",
                homeTown: userProfile.homeTown || "",
                liveIn: userProfile.liveIn || "",
                phone: userProfile.phone || "",
                relationship: userProfile.relationship || "",
                workPlace: userProfile.workPlace || ""
            });
        }
    }, [userProfile]);

    // Handle Input Changes
    const changeEventHandler = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    // Submit Logic
    const updateUserProfile = async () => {
        try {
            const res = await axios.put(`${import.meta.env.VITE_URL}/user/update-intro`, userData, {
                withCredentials: true
            });
            if (res.data.success) {
                // We dispatch res.data.bio because your controller returns { bio, success, message }
                dispatch(setUserProfile(res.data.bio));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        }
    };

    return (
        <div className="about-wrapper">
            <header className="about-header">
                <h2>Edit Intro</h2>
            </header>

            <div className="about-form-grid">
                
                {/* BIO SECTION */}
                <div className="input-group full-width">
                    <label><AlignLeft size={18} /> Bio</label>
                    <textarea 
                        name="bioText"
                        value={userData.bioText}
                        onChange={changeEventHandler}
                        placeholder="Write something about yourself..."
                    />
                </div>

                {/* WORKPLACE */}
                <div className="input-group">
                    <label><Briefcase size={18} /> Workplace</label>
                    <input 
                        type="text"
                        name="workPlace"
                        value={userData.workPlace}
                        onChange={changeEventHandler}
                    />
                </div>

                {/* EDUCATION */}
                <div className="input-group">
                    <label><GraduationCap size={18} /> Education</label>
                    <input 
                        type="text"
                        name="education"
                        value={userData.education}
                        onChange={changeEventHandler}
                    />
                </div>

                {/* CURRENT CITY */}
                <div className="input-group">
                    <label><MapPin size={18} /> Current City</label>
                    <input 
                        type="text"
                        name="liveIn"
                        value={userData.liveIn}
                        onChange={changeEventHandler}
                    />
                </div>

                {/* HOMETOWN */}
                <div className="input-group">
                    <label><Home size={18} /> Hometown</label>
                    <input 
                        type="text"
                        name="homeTown"
                        value={userData.homeTown}
                        onChange={changeEventHandler}
                    />
                </div>

                {/* RELATIONSHIP */}
                <div className="input-group">
                    <label><Heart size={18} /> Relationship</label>
                    <select 
                        name="relationship" 
                        value={userData.relationship} 
                        onChange={changeEventHandler}
                    >
                        <option value="">Select Status</option>
                        <option value="Single">Single</option>
                        <option value="In a relationship">In a relationship</option>
                        <option value="Married">Married</option>
                        <option value="Engaged">Engaged</option>
                    </select>
                </div>

                {/* PHONE */}
                <div className="input-group">
                    <label><Phone size={18} /> Phone Number</label>
                    <input 
                        type="text"
                        name="phone"
                        value={userData.phone}
                        onChange={changeEventHandler}
                    />
                </div>

            </div>

            <footer className="about-footer">
                <button 
                    type="button" 
                    onClick={updateUserProfile}
                    className="save-intro-btn"
                >
                    Save Changes
                </button>
            </footer>
        </div>
    );
};

export default AboutComponent;