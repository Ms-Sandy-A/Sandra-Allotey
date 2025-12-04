import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import users from "../data/users";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      toast.error("Invalid email or password");
      return;
    }

    toast.success("Login successful!");
    navigate("/settings")
  };

  return (
    <div className="bg-[#FFF5EE] h-screen flex items-center justify-center">
      <div>
        <h1 className="mb-4">
          <span className="font-bold text-[16px] text-[#3D006D]">
            CORPORATE
          </span>{" "}
          KITCHENS
        </h1>

        <div className="border-[3px] border-[#B2D8D8] bg-white w-[450px] h-[567px] mx-auto">
          <div className="flex flex-col w-[80%] mx-auto">
            <h1 className="mt-20 mb-4">Log In</h1>

            <div className="flex flex-col gap-4">
              {/* Email */}
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border py-3 px-2 text-sm font-normal outline-none text-[#C2BFBF] border-[#C2BFBF] w-[325px] h-[54px]"
              />

              {/* Password */}
              <div className="relative w-[325px]">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border py-3 px-2 text-sm outline-none font-normal text-[#C2BFBF] border-[#C2BFBF] w-full h-[54px] pr-10"
                />

                {/* Toggle */}
                <button
                  type="button"
                  className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <Eye className="text-gray-500" />
                  ) : (
                    <EyeOff className="text-gray-500" />
                  )}
                </button>
              </div>
            </div>

            <button
              onClick={handleLogin}
              className="w-[100px] h-[46px] bg-black text-white text-center mt-7 cursor-pointer"
            >
              Log In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;