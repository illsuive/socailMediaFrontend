const FriendComponent = ({ user }) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {user?.friends?.length > 0 ? (
                user.friends.map(f => <div key={f.id} className="p-4 bg-white border rounded-lg">Friend</div>)
            ) : (
                <div className="col-span-full p-10 bg-white border rounded-xl text-center">No friends yet.</div>
            )}
        </div>
    )
}

export default FriendComponent