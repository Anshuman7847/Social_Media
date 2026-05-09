import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../customhooks/useAuth";

const Login = () => {
  const [formdata, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { email, password } = formdata;
  const navigate = useNavigate();
  const { login } = useAuth();

  const isFormValid = email.trim() !== "" && password.trim() !== "";

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formdata, [name]: value });
  };

  const generateToken = (u) => {
    return u.fullname.slice(0, 3) + ".kbjh67gvbvt68b." + u.id;
  };

  const handleForm = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.get("http://localhost:3000/users");
      const user = data.find((u) => u.email === email);

      if (!user) {
        toast.error("User Not Register", {
          position: "top-center",
          autoClose: 2000,
        });
        setLoading(false);
        return;
      }

      if (user.password !== password) {
        toast.error("Invalid password", {
          position: "top-center",
          autoClose: 2000,
        });
        setLoading(false);
        return;
      }

      const token = generateToken(user);
      localStorage.setItem("jwt_token", JSON.stringify(token));

      setFormData({
        email: "",
        password: "",
      });

      toast.success("Login successfully", {
        position: "top-right",
        autoClose: 2000,
      });

      login();
      navigate("/dashboard");
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-100 dark:bg-[#0f1419] px-4 min-w-full pb-10 ">
      <div className="w-full max-w-sm space-y-4">
        <div className=" dark:bg-[#0f1419] border bg-[#2C6496] border-gray-500 p-8 rounded-lg">
          <div className="bg-transparent px-6 py-2">
            <h1 className="flex items-baseline text-4xl sm:text-4xl font-extrabold tracking-tight pl-[50px] pb-[10px]">
              <span className="text-white">Ree</span>
              <span className="text-white -mr-1.5">l</span>
              <span className="text-orange-500">Baazi</span>
            </h1>
          </div>

          <form onSubmit={handleForm} className="space-y-3">
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleInput}
              placeholder="Enter your email"
              className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            />

            <input
              type="password"
              name="password"
              value={password}
              onChange={handleInput}
              placeholder="Password"
              className="w-full px-3 py-2 placeholder:text-white bg-[#7bc1ff] dark:bg-[#262626] border border-gray-600 text-white text-sm rounded focus:outline-none focus:border-gray-400"
            />

            <button
              type="submit"
              disabled={loading || !isFormValid}
              className={`w-full py-2 rounded-md font-semibold text-white mt-2 ${loading || !isFormValid
                  ? "bg-orange-500 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-500"
                }`}
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow h-px dark:bg-gray-600 bg-orange-200"></div>
            <span className="px-4 dark:text-gray-400 text-white text-sm">OR</span>
            <div className="flex-grow h-px dark:bg-gray-600 bg-orange-200"></div>
          </div>

          <div className="text-center text-orange-500 font-medium cursor-pointer">
            Log in with Facebook
          </div>

          <div className="text-center text-sm text-white mt-4 cursor-pointer">
            Forgot password?
          </div>
        </div>

        <div className="border border-gray-500 text-center py-4 text-white bg-[#2C6496] rounded-lg dark:bg-transparent">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-orange-500 font-medium cursor-pointer"
          >
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
