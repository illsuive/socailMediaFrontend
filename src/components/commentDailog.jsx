import { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import axios from 'axios';
import { X, Send, Trash2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import '../css/componentCss/commentDailog.css';

const CommentDailog = ({ post, setOpen }) => {
    const { user } = useSelector((state) => state.auth);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState([]);

    // 1. Fetch all comments for this specific post
    const fetchAllComments = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_URL}/comment/all/${post._id}`, {
                withCredentials: true
            });
            if (res.data.success) {
                setComments(res.data.comments);
            }
        } catch (error) {
            console.error("Fetch Error:", error);
        }
    };

    useEffect(() => {
        fetchAllComments();
    }, [post._id]);

    // 2. Handle New Comment Submission
    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/comment/create/${post._id}`, {
                comment: commentText
            }, { withCredentials: true });

            if (res.data.success) {
                // Optimistically add the comment to the list with user details
                const newCommentWithUser = {
                    ...res.data.comment,
                    like: [], 
                    numberOfLike: 0,
                    userId: {
                        _id: user._id,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        profilePicture: user.profilePicture
                    }
                };
                setComments([newCommentWithUser, ...comments]);
                setCommentText('');
                toast.success("Comment posted!");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error adding comment");
        }
    };

    // 3. Handle Like/Unlike with Immediate UI Color Change
    const handleLikeComment = async (commentId) => {
        try {
            const res = await axios.put(`${import.meta.env.VITE_URL}/comment/like/${commentId}`, {}, { 
                withCredentials: true 
            });
            
            if (res.data.success) {
                setComments(prev => prev.map(c => 
                    c._id === commentId 
                    ? { 
                        ...c, 
                        numberOfLike: res.data.numberOfLike, 
                        like: res.data.comment.like 
                      } 
                    : c
                ));
            }
        } catch (error) {
            toast.error("Failed to update like");
        }
    };

    // 4. Handle Delete Comment
    const handleDeleteComment = async (commentId) => {
        try {
            const res = await axios.delete(`${import.meta.env.VITE_URL}/comment/delete/${commentId}`, { 
                withCredentials: true 
            });
            if (res.data.success) {
                setComments(comments.filter(c => c._id !== commentId));
                toast.success("Comment deleted");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error deleting comment");
        }
    };

    return (
        <div className="comment-dialog-overlay">
            <div className="comment-dialog-content">
                <div className="dialog-header">
                    <h3>Comments</h3>
                    <button className="close-btn" onClick={() => setOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <div className="comments-display-area">
                    {comments.length > 0 ? (
                        comments.map((c) => {
                            const isCommentOwner = user?._id === c.userId?._id;
                            const hasLiked = c.like?.includes(user?._id);

                            return (
                                <div key={c._id} className="comment-item">
                                    <img 
                                        src={c.userId?.profilePicture || '/default-avatar.png'} 
                                        alt="user" 
                                        className="comment-avatar" 
                                    />
                                    <div className="comment-text-wrapper">
                                        <div className="comment-main-content">
                                            <span className="comment-user-name">
                                                {c.userId?.firstName} {c.userId?.lastName}
                                            </span>
                                            <p className="comment-content">{c.content}</p>
                                        </div>
                                        
                                        <div className="comment-actions">
                                            <button className="c-action-btn">Reply</button>
                                            
                                            {/* LIKE BUTTON WITH DYNAMIC BLUE COLOR */}
                                            <button 
                                                className="c-action-btn like-btn" 
                                                onClick={() => handleLikeComment(c._id)}
                                                style={{ 
                                                    color: hasLiked ? '#1877F2' : 'inherit',
                                                    fontWeight: hasLiked ? '600' : '500'
                                                }}
                                            >
                                                <Heart 
                                                    size={14} 
                                                    fill={hasLiked ? "#1877F2" : "none"} 
                                                    strokeWidth={hasLiked ? 0 : 2}
                                                />
                                                <span style={{ marginLeft: '4px' }}>
                                                    {c.numberOfLike > 0 ? c.numberOfLike : 'Like'}
                                                </span>
                                            </button>

                                            <span className="comment-time">
                                                {new Date(c.createdAt).toLocaleString('en-IN', {
                                                    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                                                })}
                                            </span>
                                            
                                            {isCommentOwner && (
                                                <button 
                                                    className="comment-delete-btn" 
                                                    onClick={() => handleDeleteComment(c._id)}
                                                >
                                                    <Trash2 size={14} color="#ed4956" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="no-comments-container">
                             <p className="no-comments">No comments yet. Be the first!</p>
                        </div>
                    )}
                </div>

                <form className="dialog-input-form" onSubmit={handleCommentSubmit}>
                    <img src={user?.profilePicture || '/default-avatar.png'} alt="me" className="mini-avatar" />
                    <input
                        type="text"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        autoFocus
                    />
                    <button type="submit" className="send-btn" disabled={!commentText.trim()}>
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CommentDailog;