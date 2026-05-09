import axios from "axios";
import React, { useEffect, useState } from "react";
import { BsRocketFill } from "react-icons/bs";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../customhooks/useAuth";

const UpdateProfile = () => {
  const [formdata, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    conformpassword: "",
    profile_url:""
  });
   const {profileID}=useParams()
  console.log(profileID)
    const fdata=async () => {
        const {data}=await axios.get(`http://localhost:3000/users/${profileID}`)
        setFormData({...data,conformpassword:data.password})
    }
  useEffect(()=>{
      fdata()
  },[])


  const navigate = useNavigate();
  const { fullname, email, password, conformpassword, profile_url } = formdata;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formdata, [name]: value });
  };

  const handelForm = async (e) => {
    e.preventDefault();

    if (password !== conformpassword) {
      toast.error("Password is not matching", { position: "top-center" });
      return;
    }

    const finaldata = {
      profile_url,
      fullname,
      email,
      password,
    };
    
    try {
      const {data} = await axios.put(`http://localhost:3000/users/${profileID}`, finaldata);
      console.log(data)
      toast.success("Updation success", { position: "top-right" });
      setFormData({
        fullname: "",
        email: "",
        password: "",
        conformpassword: "",
        profile_url:""
      });
       navigate(`/dashboard/profile/${profileID}`);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
  <div className="min-h-screen bg-white flex justify-center pt-10">
    <div className="w-full max-w-2xl px-4">

      {/* Header */}
      <h2 className="text-xl font-semibold mb-8">Edit Profile</h2>

      {/* Profile Top */}
      <div className="flex items-center gap-6 mb-8">
        <img
          src={profile_url || "/avatar.png"}
          alt="profile"
          className="w-20 h-20 rounded-full object-cover border"
        />

        <div>
          <p className="font-semibold">{fullname || "Username"}</p>
          <p className="text-sm text-gray-500">{email}</p>
          <button className="mt-1 text-blue-500 text-sm font-medium">
            Change profile photo
          </button>
        </div>
      </div>

     
      <form onSubmit={handelForm} className="space-y-6">

       
        <div className="flex items-center gap-6">
          <label className="w-32 text-right font-medium">Name</label>
          <input
            type="text"
            name="fullname"
            value={fullname}
            onChange={handleInput}
            className="flex-1 border rounded px-3 py-2"
          />
        </div>

        <div className="flex items-center gap-6">
          <label className="w-32 text-right font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleInput}
            className="flex-1 border rounded px-3 py-2"
          />
        </div>

        <div className="flex items-center gap-6">
          <label className="w-32 text-right font-medium">Profile Photo</label>
          <input
            type="url"
            name="profile_url"
            value={profile_url}
            onChange={handleInput}
            className="flex-1 border rounded px-3 py-2"
          />
        </div>

        <div className="flex items-center gap-6">
          <label className="w-32 text-right font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleInput}
            className="flex-1 border rounded px-3 py-2"
          />
        </div>

        <div className="flex items-center gap-6">
          <label className="w-32 text-right font-medium">Confirm</label>
          <input
            type="password"
            name="conformpassword"
            value={conformpassword}
            onChange={handleInput}
            className="flex-1 border rounded px-3 py-2"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded text-sm font-semibold hover:bg-blue-600"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-blue-500 text-sm font-semibold"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  </div>
);

};

export default UpdateProfile;






//  <div className="w-full  h-[89vh] flex  bg-gradient-to-br from-indigo-600 to-purple-600">
//       <div className=" w-[30%] h-full bg-slate-100 flex flex-col items-center justify-center">
//         <div className=" items-center gap-3 mb-6">
//           <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center [perspective:1000px]">
//             <BsRocketFill fill="blue" className="w-24 h-24 animate-myRocket [transform-style:preserve-3d] transform-gpu"/>
//           </div>
//           <h2 className="text-3xl font-bold">Welcome</h2>
//         </div>
//         <p className="text-sm opacity-90 text-center max-w-xs">
//           You are 30 seconds away from earning your own money.
//         </p>
//       </div>
//       <div className="w-[70%] h-full bg-slate-400">2</div>
//     </div>