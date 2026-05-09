import axios from "axios";
import React, { useState } from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [formdata, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    conformpassword: "",
    profile_url:"",

  });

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
      fullname,
      email,
      password,
      profile_url
    };

    try {
      await axios.post("http://localhost:3000/users", finaldata);
      toast.success("Registration success", { position: "top-right" });

      setFormData({
        fullname: "",
        email: "",
        password: "",
        conformpassword: "",
        profile_url:""
      });

      navigate("/login");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen dark:bg-black bg-sky-200 flex flex-col items-center justify-center text-white py-5">
      <div className="w-[350px] border border-gray-700 p-[20px] dark:bg-transparent bg-[#2C6496]">
        <div className="bg-transparent px-6 py-2">
          <h1 className="flex items-baseline text-4xl font-extrabold tracking-tight pl-[50px] pb-[10px]">
            <span className="text-white">Ree</span>
            <span className="text-white -mr-1.5">l</span>
            <span className="text-orange-500">Baazi</span>
          </h1>
        </div>

        <p className="dark:text-gray-400 text-center mb-4">
          Sign up to see photos and videos from your friends.
        </p>

        <button className="w-full dark:bg-[#385185] bg-orange-500 flex items-center justify-center gap-2 py-2 rounded font-medium mb-4">
          <FaFacebookSquare />
          Log in with Facebook
        </button>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 h-px dark:bg-gray-700 bg-orange-200"></div>
          <span className="dark:text-gray-400  text-sm">OR</span>
          <div className="flex-1 h-px dark:bg-gray-700 bg-orange-200"></div>
        </div>

        <form onSubmit={handelForm} className="space-y-2">
          <input type="url" 
            name="profile_url"
            value={profile_url}
            className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            placeholder="Enter profile_url"
            onChange={handleInput}
            required


          />
          <input
            name="fullname"
            value={fullname}
            placeholder="Full Name"
            className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            onChange={handleInput}
            required
          />
          <input
            name="email"
            value={email}
            placeholder="Mobile Number or Email"
            className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff80] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            onChange={handleInput}
            required
          />

          <input
            name="password"
            type="password"
            value={password}
            placeholder="Password"
            className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            onChange={handleInput}
            required
          />

          <input
            name="conformpassword"
            type="password"
            value={conformpassword}
            placeholder="Confirm Password"
            className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            onChange={handleInput}
            required
          />

          

          <button className="w-full bg-orange-400 py-2 rounded text-sm font-semibold mt-2">
            Sign up
          </button>
        </form>
      </div>

      <div className="w-[350px] border dark:bg-transparent dark:border-gray-700 bg-[#2C6496] mt-3 p-4 text-center">
        Have an account?{" "}
        <Link to="/login" className="text-orange-500 font-medium">
          Log in
        </Link>
      </div>
    </div>
  );
};

export default Register;
