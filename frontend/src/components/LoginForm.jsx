import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { SiSimplelogin } from "react-icons/si";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LoginForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [serverErrorMessage, setServerErrorMessage] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get("http://localhost:5000/", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          navigate("/");
        })
        .catch((err) => {
          console.error(err.response.data.error);
          localStorage.removeItem("token");
        });
    }
  }, [navigate]);

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/login", data);
      setSuccessMessage(res.data.message);
      localStorage.setItem("token", res.data.token);
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setServerErrorMessage(
        err.response?.data?.error || "Login failed! Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-[url('../../public/bg.svg')] bg-center bg-no-repeat bg-cover">
      <div className="min-h-[350px] w-1/4 min-w-[300px] flex flex-col items-center gap-6 py-12 px-8 bg-white/80 shadow-lg rounded-4xl ">
        <div className="flex items-center justify-center gap-2 ">
          <SiSimplelogin className="w-10 h-10 mt-3" />
          <h1 className="font-semibold text-3xl text-gray-800">LogIn</h1>
        </div>
        {successMessage && (
          <p className="font-semibold text-green-600 text-center">
            {successMessage}
          </p>
        )}
        {serverErrorMessage && (
          <p className="font-semibold text-red-600 text-center">
            {serverErrorMessage}
          </p>
        )}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col w-full"
        >
          <input
            {...register("email", {
              required: "Please enter your email.",
            })}
            placeholder="Email"
            type="email"
            disabled={isSubmitting}
            className={`border border-gray-400 shadow rounded-3xl focus:outline-emerald-500 px-4 py-2 w-full transition-all transition-colors placeholder-gray-400 ${
              errors.email ? "border-red-500 focus:outline-red-500" : ""
            }`}
          />
          {errors.email && (
            <p className="mt-0 text-red-500 text-center transition-all">
              {errors.email.message}
            </p>
          )}
          <input
            {...register("password", {
              required: "Please enter your password.",
              minLength: {
                value: 8,
                message: "Password must be atleast 8 char long..",
              },
            })}
            disabled={isSubmitting}
            placeholder="Password"
            type="password"
            className={`border border-gray-400 shadow rounded-3xl focus:outline-emerald-500 px-4 py-2 w-full transition-all transition-colors mt-4 placeholder-gray-400 ${
              errors.password ? "border-red-500 focus:outline-red-500" : ""
            }`}
          />
          {errors.password && (
            <p className="mt-0 text-red-500 text-center transition-all">
              {errors.password.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`border border-gray-400 bg-emerald-600 w-full rounded-3xl text-white py-2 px-4 mt-8 cursor-pointer hover:bg-emerald-700 transition-all ${
              isSubmitting ? "!opacity-60 !cursor-not-allowed" : ""
            }`}
          >
            Login
          </button>
        </form>
        <p className="text-gray-700">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold hover:text-lg transition-all"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;
