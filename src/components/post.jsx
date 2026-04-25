import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import CreatePost from '../components/createPost.jsx';
import PostCard from '../components/postCard.jsx';

const PostComponent = () => {
    const { user } = useSelector((state) => state.auth);
    const { allPost } = useSelector((state) => state.post);

    // Optimized filtering: only runs when allPost or user changes
    // We use useMemo to prevent unnecessary calculations on every render
    const filteredPosts = useMemo(() => {
        if (!allPost || !user) return [];
        
        // Filter posts where the creator's ID matches the logged-in user's ID
        return allPost.filter((post) => post.user?._id === user._id);
    }, [allPost, user]);

    return (
        <div className="flex flex-col gap-6">
            {/* Create Post Section */}
            <CreatePost /> 

            {/* User Posts List */}
            <div className="user-posts-list">
                {filteredPosts.length > 0 ? (
                    // We reverse it to show newest posts first if your backend doesn't
                    [...filteredPosts].reverse().map((post) => (
                        <PostCard key={post._id} post={post} />
                    ))
                ) : (
                    <div className="p-10 bg-white rounded-xl border border-gray-200 text-center text-gray-500 shadow-sm">
                        <p className="font-medium">You haven't posted anything yet.</p>
                        <p className="text-sm">Share your first update above!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PostComponent;