import { Camera } from 'lucide-react';
import '../css/componentCss/profileImgView.css';

const ProfileImgView = ({ user, profileInputRef, coverInputRef }) => {
    return (
        <div className="moon-stage-wrapper">

            {/* 1. COVER PHOTO: THE BACKGROUND STAGE */}
            <div className="moon-cover-layer">
                {user?.coverPicture ? (
                    <img src={user.coverPicture} alt="Cover" className="cover-img" />
                ) : (
                    <div className="cover-empty-gradient" />
                )}

                {/* Edit Cover - Frosty Button */}
                <button 
                    
                    className="cam-trigger-glass cover-cam"
                    onClick={() => coverInputRef.current.click()} 
                    
                >
                    <Camera size={20} />
                </button>
            </div>

            {/* 2. IDENTITY AREA: THE FLOATING STAGE */}
            <div className="moon-identity-layer">

                {/* Avatar Squircle with Frosty Edit Icon */}
                <div className="profile-avatar-stack">
                    <img
                        src={user?.profilePicture || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.firstName}`}
                        // src={user?.profilePicture}
                        alt="Profile"
                    />
                    <button
                        onClick={() => profileInputRef.current.click()}
                        className="cam-trigger-glass profile-cam"
                    >
                        <Camera size={18} />
                    </button>
                </div>

                {/* Text Information (No buttons) */}
                <div className="profile-text-info">

                    {/* Centered Name */}
                    <div className="user-name-row">
                        <h1>{user?.firstName} {user?.lastName}</h1>
                    </div>

                    {/* Social Stats Strip */}
                    <div className="user-stats-strip">
                        <div className="stat-pill">
                            <strong>{user?.friends?.length || 0}</strong>
                            <span>Friends</span>
                        </div>
                        <div className="stat-pill">
                            <strong>{user?.followers?.length || 0}</strong>
                            <span>Followers</span>
                        </div>
                        <div className="stat-pill">
                            <strong>{user?.following?.length || 0}</strong>
                            <span>Following</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProfileImgView;