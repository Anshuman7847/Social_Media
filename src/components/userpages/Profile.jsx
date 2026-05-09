import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../customhooks/useAuth";

const Profile = () => {
  const { logout } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState({});
  const [posts, setPosts] = useState([]);

  
  const fetchUser = async () => {
    const { data } = await axios.get(
      `http://localhost:3000/users/${id}`
    );
    setCurrentUser(data);
  };

 
  const fetchPosts = async () => {
    const { data } = await axios.get(
      "http://localhost:3000/posts"
    );

    const userPosts = data.filter(
      (post) => String(post.userId) === String(id)
    );

    setPosts(userPosts);
  };

  useEffect(() => {
    fetchUser();
    fetchPosts();
  }, [id]);

  const handleDelete = async (userId) => {
    await axios.delete(
      `http://localhost:3000/users/${userId}`
    );
    toast.success("Account Deleted");
    localStorage.removeItem("jwt_token");
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white flex justify-center pt-10">
      <div className="w-full max-w-4xl px-4">

        
        <div className="flex items-center gap-10">
          <img
            src={currentUser.profile_url || "/avatar.png"}
            alt="profile"
            className="w-36 h-36 rounded-full object-cover border"
          />

          <div className="flex-1">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-light">
                {currentUser.fullname}
              </h2>

              <Link
                to={`/dashboard/updateprofile/${currentUser.id}`}
                className="border px-4 py-1 rounded text-sm font-medium"
              >
                Edit Profile
              </Link>

              <button
                onClick={() => handleDelete(currentUser.id)}
                className="border border-red-500 text-red-500 px-4 py-1 rounded text-sm font-medium"
              >
                Delete
              </button>
            </div>

           
            <div className="flex gap-6 mt-4 text-sm">
              <span><b>{posts.length}</b> posts</span>
              <span><b>0</b> followers</span>
              <span><b>0</b> following</span>
            </div>

            
            <div className="mt-4 text-sm">
              <p className="font-semibold">
                {currentUser.fullname}
              </p>
              <p className="text-gray-600">
                Passionate React developer 🚀
              </p>
            </div>
          </div>
        </div>

       
        <hr className="my-10" />

        
        <div className="grid grid-cols-3 gap-1">
          {posts.map((post) => (
            <div
              key={post.id}
              className="aspect-square bg-gray-200 overflow-hidden"
            >
              <img
                src={post.imageUrl}
                alt="post"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Profile;
