import React, { useEffect, useState } from "react";
import {
  FaHeart,
  FaRegCommentDots,
  FaShare,
  FaEllipsisV,
  FaTrash,
  FaEdit,
} from "react-icons/fa";
import axios from "axios";
import { useAuth } from "../../customhooks/useAuth";

const PostCard = () => {
  const [posts, setPosts] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [editPostId, setEditPostId] = useState(null);
  const [editCaption, setEditCaption] = useState("");

  const { activeUser } = useAuth();

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get("http://localhost:3000/posts");
      setPosts(res.data);
    };
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/posts/${id}`);
    setPosts(posts.filter((post) => post.id !== id));
    setOpenMenu(null);
  };

  const handleEditStart = (post) => {
    setEditPostId(post.id);
    setEditCaption(post.caption);
    setOpenMenu(null);
  };

  const handleEditSave = async (id) => {
    await axios.patch(`http://localhost:3000/posts/${id}`, {
      caption: editCaption,
    });

    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, caption: editCaption } : post
      )
    );

    setEditPostId(null);
    setEditCaption("");
  };

  const userPosts = posts.filter(
    (post) => post.userId === activeUser?.id
  );

  return (
    <div className="mx-40 my-10 space-y-6">
      {userPosts.map((post) => (
        <div key={post.id} className="bg-white rounded-2xl shadow relative">

          <div className="p-4 flex items-center justify-between border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
                {activeUser.fullname.charAt(0)}
              </div>
              <div>
                <p className="font-semibold">{activeUser.fullname}</p>
                <p className="text-xs text-gray-400">
                  {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="relative">
              <FaEllipsisV
                className="cursor-pointer text-gray-500"
                onClick={() =>
                  setOpenMenu(openMenu === post.id ? null : post.id)
                }
              />

              {openMenu === post.id && (
                <div className="absolute right-0 mt-2 w-32 bg-white border rounded-lg shadow-md z-10">
                  <button
                    onClick={() => handleEditStart(post)}
                    className="w-full px-4 py-2 flex items-center gap-2 text-sm hover:bg-gray-100"
                  >
                    <FaEdit /> Edit
                  </button>

                  <button
                    onClick={() => handleDelete(post.id)}
                    className="w-full px-4 py-2 flex items-center gap-2 text-sm text-red-500 hover:bg-gray-100"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="h-64 bg-gray-200">
            <img
              src={post.imageUrl}
              alt="post"
              className="w-full h-full  object-cover"
            />
          </div>

          <div className="p-4">
            {editPostId === post.id ? (
              <>
                <textarea
                  value={editCaption}
                  onChange={(e) => setEditCaption(e.target.value)}
                  className="w-full border rounded p-2 text-sm mb-2"
                />
                <button
                  onClick={() => handleEditSave(post.id)}
                  className="text-blue-500 text-sm font-semibold"
                >
                  Save
                </button>
              </>
            ) : (
              <p className="text-sm mb-3">{post.caption}</p>
            )}

            <div className="flex gap-6 text-gray-500 text-sm mt-3">
              <span className="flex items-center gap-1">
                <FaHeart /> Like
              </span>
              <span className="flex items-center gap-1">
                <FaRegCommentDots /> Comment
              </span>
              <span className="flex items-center gap-1">
                <FaShare /> Share
              </span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default PostCard;
