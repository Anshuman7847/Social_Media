import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { CiUser } from "react-icons/ci";
import { LiaUserEditSolid } from "react-icons/lia";
import { IoAddOutline, IoLogOutOutline } from "react-icons/io5";
import { LuImages } from "react-icons/lu";
import { MdOutlineExplore } from "react-icons/md";
import { SlSettings } from "react-icons/sl";
import { useAuth } from "../../customhooks/useAuth";
const Dashboard = () => {
  const token = JSON.parse(localStorage.getItem("jwt_token"));
  const id = token.split(".")[2];

  const navigate=useNavigate()
  const {logout,setActiveUser,activeUser}=useAuth()
  const fdata = async () => {
    const { data } = await axios.get(`http://localhost:3000/users/${id}`);
    console.log(data);
    setActiveUser(data)
  };

  useEffect(() => {
    fdata();
  }, []);

     
  const handlelogout=()=>{
    localStorage.removeItem("jwt_token")
    logout()
    navigate("/")
  }
  return (
    <div className="h-[96vh] flex bg-gray-100">

      <aside className="w-[18%] h-full pl-2 text-[#437aaa] bg-white shadow-lg dark:bg-black dark:text-white">
        <img src={activeUser.profile_url} alt="" className="w-[80px] h-[80px] rounded-full bg-[#2a74b5] border-2 border-[#2a74b5] ml-16 mt-4"/>
        <div className="p-1 border-b border-sky-200">
          <h2 className="text-2xl  text-center font-bold text-orange-500"><Link to="/dashboard">{activeUser.fullname} Panel</Link></h2>
        </div>
        <nav className="p-4 space-y-2 ">
          <NavLink to={`/dashboard/profile/${id}`} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#0088ff17]  font-medium flex items-center gap-3">
            <CiUser /> My Profile
          </NavLink>
          <NavLink to={`/dashboard/updateprofile/${activeUser.id}`} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#0088ff17]  font-medium flex items-center gap-3">
            <LiaUserEditSolid /> Edit Profile
          </NavLink>

          <div className="pt-4 border-t border-sky-200">
            <p className="px-4 text-xs uppercase text-orange-300 mb-2">Posts</p>
            <Link to={"/dashboard/CreatePost"} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#0088ff17] font-medium flex items-center gap-3">
              <IoAddOutline /> Create Post
            </Link>
            <Link to={"/dashboard/myposts"} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#0088ff17]  font-medium flex items-center gap-3">
              <LuImages /> My Posts
            </Link>
            <Link to={"/dashboard/exploreposts"} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#0088ff17]  font-medium flex items-center gap-3">
              <MdOutlineExplore /> Explore Posts
            </Link>
          </div>

          <div className="pt-4 border-t border-sky-200">
            <Link to={"/dashboard/settings"} className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#0088ff17]  font-medium flex items-center gap-3">
              <SlSettings /> Settings
            </Link>
            <button onClick={handlelogout} className="w-full text-left px-4 py-2 rounded-lg hover:bg-orange-100 text-orange-500 font-medium flex items-center gap-3">
              <IoLogOutOutline /> Logout
            </button>
          </div>
        </nav>
      </aside>
        <div className="w-[82%] h-full overflow-y-scroll no-scrollbar dark:bg-slate-800">
            <Outlet/>
        </div>
    </div>
  );
};

export default Dashboard;