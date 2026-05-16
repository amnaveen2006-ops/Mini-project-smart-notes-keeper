import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [errors, setErrors] =
    useState({});

  const validateForm = () => {

    let newErrors = {};

    if (!email.trim()) {

      newErrors.email =
        "Please enter email address";

    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
    ) {

      newErrors.email =
        "Please enter valid email address";

    }

    if (!password.trim()) {

      newErrors.password =
        "Please enter password";

    } else if (password.length < 6) {

      newErrors.password =
        "Password must contain minimum 6 characters";

    }

    setErrors(newErrors);

    return Object.keys(newErrors)
      .length === 0;

  };

  const handleLogin = async (e) => {

    e.preventDefault();

    const isValid =
      validateForm();

    if (!isValid) {

      return;

    }

    const res = await axios.get(
      `http://localhost:3000/users?email=${email}&password=${password}`
    );

    if (res.data.length > 0) {

      localStorage.setItem(
        "user",
        JSON.stringify(res.data[0])
      );

      navigate("/");

    } else {

      alert(
        "Invalid email or password"
      );

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-4">

      <form
        onSubmit={handleLogin}
        className="bg-white/90 backdrop-blur-md p-8 rounded-[35px] shadow-2xl w-full max-w-md"
      >

        <div className="text-center mb-8">

          <h1 className="text-5xl font-black text-blue-600">

            Welcome

          </h1>

          <p className="text-gray-500 mt-2">

            Login to continue

          </p>

        </div>

        <div className="flex flex-col gap-4">

          {/* EMAIL */}

          <div>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            {
              errors.email && (

                <p className="text-red-500 text-sm mt-2 font-semibold">

                  {errors.email}

                </p>

              )
            }

          </div>

          {/* PASSWORD */}

          <div>

            <input
              type={
                showPassword
                ? "text"
                : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            <label className="flex items-center gap-2 mt-2 text-sm text-gray-600">

              <input
                type="checkbox"
                checked={showPassword}
                onChange={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              />

              Show Password

            </label>

            {
              errors.password && (

                <p className="text-red-500 text-sm mt-2 font-semibold">

                  {errors.password}

                </p>

              )
            }

          </div>

          {/* LOGIN BUTTON */}

          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] transition duration-300">

            Login

          </button>

          {/* SIGNUP LINK */}

          <Link
            to="/signup"
            className="text-center font-semibold text-blue-600"
          >

            Create New Account

          </Link>

        </div>

      </form>

    </div>

  )
}

export default Login