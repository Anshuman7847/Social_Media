import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaArrowLeft, FaSmile, FaMapMarkerAlt, FaUserTag } from "react-icons/fa";
import { useAuth } from "../../customhooks/useAuth";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const { activeUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    imageUrl: "",
    caption: "",
    tags: "",
    audio: "",
    people: "",
    location: "",
  });

  const { imageUrl, caption, tags, audio, people, location } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    
    if (
      !imageUrl ||
      !caption ||
      !tags ||
      !audio ||
      !people ||
      !location
    ) {
      toast.error("All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:3000/posts", {
        userId: activeUser.id,     
        imageUrl,
        caption,
        tags,
        audio,
        people,
        location,
        createdAt: new Date(),
      });

      toast.success("Post shared successfully!");

     navigate("/dashboard/myposts");


    } catch (error) {
      toast.error("Failed to share post");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex justify-center pt-6">
      <div className="w-[90%] h-[90vh] bg-[#1c1e21] rounded-xl overflow-hidden">

      
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 text-white">
          <FaArrowLeft className="cursor-pointer" />
          <h2 className="font-semibold">Create new post</h2>
          <button
            onClick={handleSubmit}
            className="text-blue-500 font-semibold"
          >
            Share
          </button>
        </div>

       
        <div className="flex h-full bg-black">

          
          <div className="w-[60%] bg-black flex flex-col items-center justify-center relative">
            <input
              type="url"
              name="imageUrl"
              value={imageUrl}
              onChange={handleChange}
              placeholder="Paste image URL"
              className="absolute top-4 w-[80%] bg-[#2a2d31] text-white p-2 rounded outline-none"
            />

            {imageUrl ? (
              <img
                src={imageUrl}
                alt="preview"
                className="w-[80%] h-[70%] object-cover"
              />
            ) : (
              <span className="text-gray-400">
                This url photo show here
              </span>
            )}
          </div>

          <div className="w-[40%] bg-[#1c1e21] text-white p-4 space-y-4 border-l border-gray-700">

            <div className="flex items-center gap-3">
              <img
                src={activeUser.profile_url}
                className="w-10 h-10 rounded-full"
                alt="profile"
              />
              <span className="font-medium">{activeUser.fullname}</span>
            </div>

            <textarea
              name="caption"
              value={caption}
              onChange={handleChange}
              placeholder="Write a caption..."
              className="w-full bg-transparent resize-none outline-none h-28 text-sm"
            />
            <div className="flex justify-between text-gray-400 text-sm">
              <FaSmile />
              <span>0/2,200</span>
            </div>

           
            <div className="flex items-center justify-between border-b border-gray-700 py-2">
              <input
                type="text"
                name="location"
                value={location}
                onChange={handleChange}
                placeholder="Add location"
                className="bg-transparent outline-none text-sm w-full"
              />
              <FaMapMarkerAlt className="text-gray-400 ml-2" />
            </div>

           
            <div className="flex items-center justify-between border-b border-gray-700 py-2">
              <input
                type="text"
                name="people"
                value={people}
                onChange={handleChange}
                placeholder="Tag people"
                className="bg-transparent outline-none text-sm w-full"
              />
              <FaUserTag className="text-gray-400 ml-2" />
            </div>

           
            <input
              name="tags"
              value={tags}
              onChange={handleChange}
              placeholder="# tags"
              className="w-full bg-transparent border-b border-gray-700 p-2 outline-none text-sm"
            />

           
            <input
              name="audio"
              value={audio}
              onChange={handleChange}
              placeholder="Add audio"
              className="w-full bg-transparent border-b border-gray-700 p-2 outline-none text-sm"
            />

          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
