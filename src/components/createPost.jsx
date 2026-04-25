import { useState, useRef } from 'react'
import { Image, Video, X, FileText, Smile, Send } from 'lucide-react'
import '../css/componentCss/createPost.css'
import { useSelector, useDispatch } from 'react-redux'
import { setAllPost } from '../redux/reducers/postSlice' // Ensure path is correct
import { toast } from 'sonner'
import axios from 'axios'

const CreatePost = () => {
    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.auth)
    const { allPost } = useSelector((state) => state.post)

    const [dialogBox, setDialogBox] = useState(false)
    const [loading, setLoading] = useState(false)
    const [filePreview, setFilePreview] = useState(null)
    const [postData, setPostData] = useState({
        context: '',
        file: null,
        type: 'text'
    })

    const fileInputRef = useRef(null)

    const postActions = [
        { label: 'Photo', icon: Image, color: '#45BD62', type: 'image' },
        { label: 'Video', icon: Video, color: '#F02849', type: 'video' },
        { label: 'Feeling', icon: Smile, color: '#F7B928', type: 'text' },
    ]

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPostData({ ...postData, file: file });
            setFilePreview(URL.createObjectURL(file));
        }
    };

    const triggerUpload = (type) => {
        setPostData({ ...postData, type });
        fileInputRef.current.click();
    };

    const removeFile = () => {
        setPostData({ ...postData, file: null });
        setFilePreview(null);
    };

    const handleOpenDialog = (type = 'text') => {
        setPostData({ ...postData, type });
        setDialogBox(true);
    };

    const submitPostUpload = async () => {
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("context", postData.context);

            if (postData.file) {
                formData.append("image", postData.file);
            }

            const res = await axios.post(`${import.meta.env.VITE_URL}/post/create`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true
            });

            if (res.data.success) {
                toast.success(res.data.message);
                // Update Redux Store so the post appears instantly
                dispatch(setAllPost([res.data.post, ...allPost]));

                // Reset State
                setPostData({ context: '', file: null, type: 'text' });
                setFilePreview(null);
                setDialogBox(false);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create post");
        } finally {
            setLoading(false);
        }
    }



    return (
        <div className="create-post-container">
            <div className="create-post-card">
                <div className="input-wrapper">
                    <img src={user?.profilePicture || '/default-avatar.png'} alt="User" className="user-avatar" />
                    <div className="field-container" onClick={() => handleOpenDialog()}>
                        <input
                            type="text"
                            placeholder={`What's on your mind, ${user?.firstName}?`}
                            readOnly
                        />
                    </div>
                </div>
                <hr className="divider" />
                <div className="actions-container">
                    {postActions.map((action) => (
                        <div key={action.label} className="action-item" onClick={() => handleOpenDialog(action.type)}>
                            <action.icon size={22} color={action.color} />
                            <span>{action.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {dialogBox && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Create Post</h3>
                            <button onClick={() => setDialogBox(false)}><X size={20} /></button>
                        </div>

                        <div className="modal-body">
                            <textarea
                                placeholder={`What's on your mind, ${user?.firstName}?`}
                                value={postData.context}
                                onChange={(e) => setPostData({ ...postData, context: e.target.value })}
                            />

                            <div className="media-upload-container">
                                {!filePreview ? (
                                    <div className="upload-options">
                                        <div className="upload-card" onClick={() => triggerUpload('image')}>
                                            <Image size={24} color="#45BD62" />
                                            <span>Add Photo</span>
                                        </div>
                                        <div className="upload-card" onClick={() => triggerUpload('video')}>
                                            <Video size={24} color="#F02849" />
                                            <span>Add Video</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="preview-wrapper">
                                        <button className="remove-preview" onClick={removeFile}><X size={16} /></button>
                                        {postData.type === 'image' ? (
                                            <img src={filePreview} alt="preview" className="preview-media" />
                                        ) : (
                                            <video src={filePreview} className="preview-media" controls />
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept={postData.type === 'image' ? "image/*" : "video/*"}
                            style={{ display: 'none' }}
                        />

                        <div className="modal-footer">
                            <button
                                className="post-submit-btn"
                                onClick={submitPostUpload}
                                disabled={loading || (!postData.context && !postData.file)}
                            >
                                {loading ? "Posting..." : "Post to MoonMedia"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CreatePost;