import { useState, useRef } from 'react';
import { useSelector, useDispatch } from "react-redux";
import axios from 'axios';
import {
    MoreHorizontal, ThumbsUp, MessageCircle, Share2,
    Globe, Trash2, Edit3, Flag, UserPlus, X, Image as ImageIcon
} from 'lucide-react';
import '../css/componentCss/postCard.css';
import { setAllPost } from '../redux/reducers/postSlice.js';
import { toast } from 'sonner';
import CommentDailog from './commentDailog.jsx';

const PostCard = ({ post }) => {
    const dispatch = useDispatch();
    const fileInputRef = useRef(null);
    const { allPost } = useSelector((state) => state.post);
    const { user } = useSelector((state) => state.auth);

    // General UI States
    const [showOptions, setShowOptions] = useState(false);
    const [openCommentDialog, setOpenCommentDialog] = useState(false);
    
    // Like States
    const [liked, setLiked] = useState(post.likes?.includes(user?._id) || false);
    const [postLikeCount, setPostLikeCount] = useState(post.likes?.length || 0);

    // Edit States
    const [dialogBox, setDialogBox] = useState(false);
    const [editText, setEditText] = useState(post.context);
    const [selectedFile, setSelectedFile] = useState(null);
    const [filePreview, setFilePreview] = useState(post.image || null);
    const [isUpdating, setIsUpdating] = useState(false);

    const postId = post._id;
    const isOwner = user?._id === post.user?._id;

    // --- FILE HANDLING ---
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setFilePreview(URL.createObjectURL(file));
        }
    };

    // --- LIKE / DISLIKE LOGIC ---
    const handleLikeAndDislike = async () => {
        try {
            const res = await axios.put(`${import.meta.env.VITE_URL}/post/like/${postId}`, {}, { withCredentials: true });
            if (res.data.success) {
                const isNowLiked = res.data.type === 'like';
                setLiked(isNowLiked);
                setPostLikeCount(prev => isNowLiked ? prev + 1 : prev - 1);
                
                const updatedPosts = allPost.map((p) => p._id === postId ? {
                    ...p,
                    likes: isNowLiked ? [...p.likes, user._id] : p.likes.filter(id => id !== user._id)
                } : p);
                dispatch(setAllPost(updatedPosts));
            }
        } catch (error) {
            toast.error("Error updating like");
        }
    };

    // --- UPDATE POST LOGIC ---
    const handleUpdatePost = async () => {
        try {
            setIsUpdating(true);
            const formData = new FormData();
            formData.append('context', editText);
            if (selectedFile) {
                formData.append('postUpdateImage', selectedFile);
            }

            const res = await axios.put(
                `${import.meta.env.VITE_URL}/post/update/${postId}`, 
                formData, 
                { headers: { 'Content-Type': 'multipart/form-data' }, withCredentials: true }
            );

            if (res.data.success) {
                dispatch(setAllPost(allPost.map(p => p._id === postId ? res.data.post : p)));
                setDialogBox(false);
                setSelectedFile(null);
                toast.success("Post updated successfully!");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        } finally {
            setIsUpdating(false);
        }
    };

    // --- DELETE LOGIC ---
    const handleDeletePost = async () => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;
        try {
            const res = await axios.delete(`${import.meta.env.VITE_URL}/post/delete/${postId}`, { withCredentials: true });
            if (res.data.success) {
                const newPostData = allPost.filter(p => p._id !== postId);
                dispatch(setAllPost(newPostData));
                toast.success('Post deleted successfully!');
            }
        } catch (error) {
            toast.error("Error deleting post");
        }
    };

    const PostOptions = isOwner ? [
        { icon: Edit3, label: 'Edit Post', action: () => setDialogBox(true) },
        { icon: Trash2, label: 'Delete Post', action: handleDeletePost },
    ] : [
        { icon: UserPlus, label: 'Follow User', action: null },
        { icon: Share2, label: 'Share Post', action: null },
    ];

    console.log("Current allPost data:", allPost);

    return (
        <div className="post-card">
            {/* Header */}
            <div className="post-header">
                <div className="user-info">
                    <img src={post.user?.profilePicture || '/default-avatar.png'} alt="avatar" className="post-avatar" />
                    <div className="post-meta">
                        <h4 className="user-name">{`${post.user?.firstName} ${post.user?.lastName}`}</h4>
                        <div className="post-time-privacy">
                            <span>{new Date(post.createdAt).toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                            <span className="dot">•</span>
                            <Globe size={12} />
                        </div>
                    </div>
                </div>

                <div className="options-container">
                    <button className="option-btn" onClick={() => setShowOptions(!showOptions)}>
                        <MoreHorizontal size={20} />
                    </button>
                    {showOptions && (
                        <div className="options-dropdown">
                            {PostOptions.map((option, index) => (
                                <div key={index} className="dropdown-item" onClick={() => { option.action?.(); setShowOptions(false); }}>
                                    <option.icon size={16} /> {option.label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="post-body">
                <p className="post-context">{post.context}</p>
                {post.image && <img src={post.image} alt="post content" className="post-image" />}
            </div>

            {/* Actions */}
            <div className="post-footer-section">
                <div className="post-stats">
                    <span>{postLikeCount} Likes</span>
                    <span>{post.comments?.length || 0} Comments</span>
                </div>
                <hr className="post-divider" />
                <div className="post-actions">
                    <button className={`action-btn ${liked ? 'active-like' : ''}`} onClick={handleLikeAndDislike}>
                        <ThumbsUp size={20} fill={liked ? "#1877f2" : "none"} stroke={liked ? "#1877f2" : "currentColor"} />
                        Like
                    </button>
                    <button className="action-btn" onClick={() => setOpenCommentDialog(true)}>
                        <MessageCircle size={20} /> Comment
                    </button>
                </div>
            </div>

            {/* Edit Modal */}
            {dialogBox && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Edit Post</h3>
                            <button onClick={() => setDialogBox(false)}><X size={20} /></button>
                        </div>
                        <div className="modal-body">
                            <textarea
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                placeholder="Edit your thoughts..."
                                autoFocus
                            />
                            <div className="edit-media-container" onClick={() => fileInputRef.current.click()}>
                                {filePreview ? (
                                    <div className="preview-wrapper">
                                        <img src={filePreview} alt="preview" className="preview-media" />
                                        <div className="change-photo-overlay"><ImageIcon size={24} /> Change Photo</div>
                                    </div>
                                ) : (
                                    <div className="add-photo-placeholder"><ImageIcon size={24} /> Add Photo</div>
                                )}
                            </div>
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept="image/*" />
                        </div>
                        <div className="modal-footer">
                            <button className="post-submit-btn" onClick={handleUpdatePost} disabled={isUpdating}>
                                {isUpdating ? "Updating..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {openCommentDialog && <CommentDailog post={post} setOpen={setOpenCommentDialog} />}
        </div>
    );
};

export default PostCard;