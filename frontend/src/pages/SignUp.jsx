import React from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import cors from "cors";


function SignUp() {
  const primaryColor = "#FF4D2D"; // Example primary color
  const hoverColor = "#D4654F"; // Example hover color
  const bgColor = "#FFBC79"; // Example background color
  const borderColor = "#FF7F50"; // Example border color
  const [showPassword, setShowPassword] = React.useState(false);
  const [role, setRole] = React.useState("User");
  const navigate = useNavigate();
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSignUp = async () => {
  try {
    const result = await axios.post(
      `${serverUrl}/api/auth/signup`,
      { fullName, email, mobile, password, role },
      { withCredentials: true }
    );
    console.log("Signup success:", result.data);
  } catch (error) {
    console.error("Error signing up:", error);
  }
};

  return (
    <div
      className={"min-h-screen w-full flex items-center justify-center p-4"}
      style={{ backgroundColor: bgColor }}
    >
      <div
        className={
          "bg-white rounded-xl shadow-lg w-full max-w-md p-8 border [1px]"
        }
        style={{ borderColor: borderColor }}
      >
        <h1
          className={`text-3xl font-bold mb-2 text-center`}
          style={{ color: primaryColor }}
        >
          Grubzo
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Create your account to get started with delicious food delivery!
        </p>

        {/* Full Name */}
        <div className="mb-4">
          <label
            htmlFor="fullName"
            className="block text-gray-700 font-medium mb-2"
          >
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 border"
            placeholder="Enter your full name"
            style={{ border: `1px solid ${borderColor}` }}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-2"
          >
            Email Address
          </label>
          <input
            type="text"
            id="email"
            className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 border"
            placeholder="Enter your email address"
            style={{ border: `1px solid ${borderColor}` }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Mobile */}
        <div className="mb-4">
          <label
            htmlFor="mobile"
            className="block text-gray-700 font-medium mb-2"
          >
            Mobile Number
          </label>
          <input
            type="text"
            id="mobile"
            className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 border"
            placeholder="Enter your mobile number"
            style={{ border: `1px solid ${borderColor}` }}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-2"
          >
            Password
          </label>
          <div className="relative">
            <input
              type={`${showPassword ? "text" : "password"}`}
              id="password"
              className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 border"
              placeholder="Enter your password"
              style={{ border: `1px solid ${borderColor}` }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="absolute right-3.75 top-10 text-gray-500 cursor-pointer"
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
            </button>
          </div>
        </div>

        {/* Role */}
        <div className="mb-4">
          <label
            htmlFor="role"
            className="block text-gray-700 font-medium mb-2"
          >
            Role
          </label>
          <div className="flex gap-4">
            {["User", "Owner", "Delivery"].map((r) => (
              <button
                key={r} // ✅ Add this line
                className="flex-1 border rounded-lg px-3 py-2 text-center
                 font-medium transition-colors cursor-pointer"
                onClick={() => setRole(r)}
                style={
                  role === r
                    ? { backgroundColor: primaryColor, color: "white" }
                    : { border: `1px solid ${primaryColor}`, color: "#333" }
                }
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <button
          className="w-full font-semibold py-2 rounded-lg transition duration-200 bg-[#FF4D2D]
         text-white hover:bg-[#FF9A4D] cursor-alias"
          onClick={handleSignUp}
        >
          Sign Up
        </button>
        <button
          className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg py-2 
          transition duration-200 border-gray-400 hover:bg-gray-100 cursor-pointer"
          // onClick={handleGoogleSignUp}
        >
          <FcGoogle size={20} />
          <span>Sign Up with Google</span>
        </button>
        <p
          className="text-center text-gray-600 mt-6 cursor-pointer"
          onClick={() => navigate("/signin")}
        >
          Already have an account?
          <span className="text-[#FF4D2D] hover:underline font-bold">
            Sign in here
          </span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
