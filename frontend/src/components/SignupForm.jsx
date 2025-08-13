import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { SiSimplelogin } from "react-icons/si";
import axios from "axios";
import { useState } from "react";

function SignupForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [successMessage, setSuccessMessage] = useState("");
  const [serverErrorMessage, setServerErrorMessage] = useState("");

  const onSubmit = async (data) => {
    setSuccessMessage("");
    setServerErrorMessage("");
    try {
      await axios.post("http://localhost:5000/signup", data);
      setSuccessMessage("Signup successfull. You can now log in.");
      reset();
    } catch (err) {
      setServerErrorMessage(
        err.response?.data?.error || "Signup failed! Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-[url('../../public/bg.svg')] bg-center bg-no-repeat bg-cover">
      <div className="min-h-[350px] w-1/4 min-w-[300px] flex flex-col items-center gap-6 py-12 px-8 bg-white/80 shadow-lg rounded-4xl ">
        <div className="flex items-center justify-center gap-2 text-gray-800">
          <SiSimplelogin className="w-10 h-10 mt-3" />
          <h1 className="font-semibold text-3xl text-gray-800">SignUp</h1>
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
            {...register("username", {
              required: "Please enter your username.",
            })}
            placeholder="Username"
            disabled={isSubmitting}
            className={`border border-gray-400 shadow rounded-3xl focus:outline-emerald-500 px-4 py-2 w-full transition-all transition-colors placeholder-gray-400 ${
              errors.username ? "border-red-500 focus:outline-red-500" : ""
            }`}
          />
          {errors.username && (
            <p className="mt-0 text-red-500 text-center transition-all">
              {errors.username.message}
            </p>
          )}
          <input
            {...register("email", {
              required: "Please enter your email.",
            })}
            placeholder="Email"
            type="email"
            disabled={isSubmitting}
            className={`border border-gray-400 shadow rounded-3xl focus:outline-emerald-500 px-4 py-2 w-full mt-4 transition-all transition-colors placeholder-gray-400 ${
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
                message: "Password must be atleast 8 characters long..",
              },
            })}
            placeholder="Password"
            disabled={isSubmitting}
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
            {isSubmitting ? "Signing Up..." : "SignUp"}
          </button>
        </form>
        <p className="text-gray-700">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold hover:text-lg transition-all"
          >
            LogIn
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignupForm;
