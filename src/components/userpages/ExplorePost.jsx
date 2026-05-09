import React, { useEffect, useState } from "react";
import { FaHeart, FaComment } from "react-icons/fa";
import axios from "axios";

const ExplorePosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/posts");
        setPosts(res.data);
      } catch (error) {
        console.error("Failed to fetch posts");
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Explore</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {posts.map((post) => (
          <div
            key={post.id}
            className="relative group aspect-square bg-gray-200 overflow-hidden"
          >
           
            <img
              src={post.imageUrl}
              alt="post"
              className="w-full h-full object-cover"
            />

           
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition">
              <div className="flex items-center gap-1 text-white font-semibold">
                <FaHeart /> 120
              </div>
              <div className="flex items-center gap-1 text-white font-semibold">
                <FaComment /> 45
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePosts;
