import '../css/screenCss/home.css'
import { useSelector, useDispatch } from "react-redux";
import CreatePost from '../components/createPost.jsx';
import PostCard from '../components/postCard.jsx';
import { toast } from "sonner";
import axios from "axios";
import { setAllPost } from '../redux/reducers/postSlice.js';
import { useEffect } from 'react';

const HomePage = () => {
    const dispatch = useDispatch();
    const { allPost } = useSelector((state) => state.post);

    const getAllPosts = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_URL}/post/all`, {
                withCredentials: true
            });
            if (res.data.success) {
                // Defensive check: ensure res.data.post is an array
                dispatch(setAllPost(res.data.post || []));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not load feed");
        }
    };

    useEffect(() => {
        getAllPosts();
    }, []);

    return (
        <div className="home-page-container">
            <div className="feed-wrapper">
                <CreatePost />
                
                <div className="post-scroll-area">
                    {/* 1. Check if allPost is null (Loading state) */}
                    {!allPost ? (
                        <div className="loading-state">
                            <h2>Loading your feed...</h2>
                        </div>
                    ) : (
                        /* 2. Filter out null/undefined values and check length */
                        allPost.filter(post => post !== null && post !== undefined).length === 0 ? (
                            <div className="empty-state">
                                <h2>No posts to show. Start by creating one!</h2>
                            </div>
                        ) : (
                            /* 3. Safe mapping */
                            allPost
                                .filter(post => post && post._id) 
                                .map((post) => (
                                    <PostCard key={post._id} post={post} />
                                ))
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
