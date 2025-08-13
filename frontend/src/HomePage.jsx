import { FaChild } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleClick =()=>{
    confirm("Do you want to log out?");
    localStorage.removeItem("token");
    navigate('/login');
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res.data.message);
        setSuccessMessage(res.data.user.username);
      })
      .catch((err) => {
        console.error(err.response.data.error);
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-[url('../../public/bg.svg')] bg-center bg-no-repeat bg-cover">
      <div className="min-h-[350px] w-1/4 min-w-[300px] flex justify-center items-center gap-6 p-8 bg-white/80 shadow-lg rounded-4xl ">
        <div className="flex flex-col items-center gap-8 text-gray-800">
          <h1 className="font-semibold text-3xl">Welcome {successMessage}!</h1>
          <FaChild className="h-20 w-20" />
          <button
            onClick={handleClick}
            className="border border-gray-400 bg-emerald-600 w-1/2 rounded-3xl text-white py-2 px-4 mt-2  cursor-pointer hover:bg-emerald-700 transition-all"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
