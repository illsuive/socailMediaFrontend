import { useSelector } from "react-redux"
import {toast} from 'sonner';
import {useState , useEffect} from 'react'

const PhotoComponent = () => {
    const { user } = useSelector((state) => state.auth)
    const { allPost } = useSelector((state) => state.post)
    const [loading, setLoading] = useState(true)
    const [photos, setPhotos] = useState([])

    useEffect(() => {
        if (allPost && user) {
            const userPhotos = allPost.filter((post) => post.user?._id === user._id && post.image);
            setPhotos(userPhotos);
            setLoading(false);
        }
    }, [allPost, user]);

    return (
        <div className="grid grid-cols-3 gap-2 bg-white p-4 rounded-xl border">
            {loading ? (
                <>
                    <div className="aspect-square bg-gray-200 animate-pulse rounded-lg"></div>
                    <div className="aspect-square bg-gray-200 animate-pulse rounded-lg"></div>
                    <div className="aspect-square bg-gray-200 animate-pulse rounded-lg"></div>
                </>
            ) : (
                photos.map((photo) => (
                    <div key={photo._id} className="aspect-square bg-gray-200 rounded-lg">
                        <img src={photo.image} alt="User photo" className="w-full h-full object-cover rounded-lg" />
                    </div>
                ))
            )}
        </div>
    )
}

export default PhotoComponent
