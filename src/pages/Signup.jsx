import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const validateForm = () => {

    let newErrors = {};

    if (!formData.name.trim()) {

      newErrors.name = "Please enter your name";

    }

    if (!formData.email.trim()) {

      newErrors.email = "Please enter email address";

    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {

      newErrors.email = "Please enter valid email address";

    }

    if (!formData.city.trim()) {

      newErrors.city = "Please enter city name";

    }

    if (!formData.mobile.trim()) {

      newErrors.mobile = "Please enter mobile number";

    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {

      newErrors.mobile = "Please enter valid 10 digit mobile number";

    }

    if (!formData.password.trim()) {

      newErrors.password = "Please enter password";

    } else if (formData.password.length < 6) {

      newErrors.password = "Password must contain minimum 6 characters";

    }

    if (!formData.confirmPassword.trim()) {

      newErrors.confirmPassword = "Please confirm your password";

    } else if (
      formData.password !== formData.confirmPassword
    ) {

      newErrors.confirmPassword =
        "Password not matched. Please enter exact match password";

    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  const handleSignup = async (e) => {

    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {

      return;

    }

    const userData = {
      name: formData.name,
      email: formData.email,
      city: formData.city,
      mobile: formData.mobile,
      password: formData.password
    };

    await api.post(
      "/users/register",
      userData
    );

  navigate("/login");

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">

      <form
        onSubmit={handleSignup}
        className="bg-white/90 backdrop-blur-md p-8 rounded-[35px] shadow-2xl w-full max-w-md"
      >

        <div className="text-center mb-8">

          <h1 className="text-5xl font-black text-indigo-600">
            Register
          </h1>

          <p className="text-gray-500 mt-2">
            Create your smart notes account
          </p>

        </div>

        <div className="flex flex-col gap-4">

          <div>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            {
              errors.name && (
                <p className="text-red-500 text-sm mt-2 font-semibold">
                  {errors.name}
                </p>
              )
            }

          </div>

          <div>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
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

          <div>

            <input
              type="text"
              name="city"
              placeholder="City"
              onChange={handleChange}
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            {
              errors.city && (
                <p className="text-red-500 text-sm mt-2 font-semibold">
                  {errors.city}
                </p>
              )
            }

          </div>

          <div>

            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              onChange={handleChange}
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            {
              errors.mobile && (
                <p className="text-red-500 text-sm mt-2 font-semibold">
                  {errors.mobile}
                </p>
              )
            }

          </div>

          <div>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            <label className="flex items-center gap-2 mt-2 text-sm text-gray-600">

              <input
                type="checkbox"
                checked={showPassword}
                onChange={() =>
                  setShowPassword(!showPassword)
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

          <div>

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="border border-gray-200 p-4 rounded-2xl bg-gray-50 w-full"
            />

            <label className="flex items-center gap-2 mt-2 text-sm text-gray-600">

              <input
                type="checkbox"
                checked={showConfirmPassword}
                onChange={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              />

              Show Confirm Password

            </label>

            {
              errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-2 font-semibold">
                  {errors.confirmPassword}
                </p>
              )
            }

          </div>

          <button type="submit" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] transition duration-300">

            Create Account

          </button>

          <Link
            to="/login"
            className="text-center font-semibold text-indigo-600"
          >

            Already have account?

          </Link>

        </div>

      </form>

    </div>

  );

}

export default Signup;