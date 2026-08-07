import {useState, useEffect } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Profile() {
  const [user, setUser] = 
  useState({});
  const fetchUser = async () =>{
    try{
    const res = await api.get("/profile")
    setUser(res.data)
  }
catch(error){
  console.log(error.message)
}
}

useEffect(() => {
  fetchUser()
},[]);

      return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-100 to-indigo-100">

      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-10">

        <div className="bg-white/90 backdrop-blur-md rounded-[35px] shadow-2xl overflow-hidden border border-gray-100">

          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 h-44 relative">

            <div className="absolute -bottom-16 left-10">

              <div className="w-32 h-32 rounded-full bg-white shadow-2xl border-4 border-white flex items-center justify-center text-5xl font-black text-blue-600">

                {
                  user?.name?.charAt(0)
                }

              </div>

            </div>

          </div>

          <div className="pt-24 pb-10 px-8">

            <div className="mb-10">

              <h1 className="text-4xl font-black text-gray-800">

                {user.name}

              </h1>

              <p className="text-gray-500 mt-2 text-lg">

                Smart Notes User

              </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="bg-slate-50 p-6 rounded-3xl shadow-md border border-gray-100">

                <p className="text-gray-400 text-sm font-semibold">
                  EMAIL ADDRESS
                </p>

                <h2 className="text-xl font-bold text-gray-800 mt-2 break-words">

                  {user.email}

                </h2>

              </div>

              <div className="bg-slate-50 p-6 rounded-3xl shadow-md border border-gray-100">

                <p className="text-gray-400 text-sm font-semibold">
                  CITY
                </p>

                <h2 className="text-xl font-bold text-gray-800 mt-2">

                  {user.city}

                </h2>

              </div>

              <div className="bg-slate-50 p-6 rounded-3xl shadow-md border border-gray-100">

                <p className="text-gray-400 text-sm font-semibold">
                  MOBILE NUMBER
                </p>

                <h2 className="text-xl font-bold text-gray-800 mt-2">

                  {user.mobile}

                </h2>

              </div>

              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-3xl shadow-xl text-white">

                <p className="text-sm font-semibold">
                  ACCOUNT STATUS
                </p>

                <h2 className="text-2xl font-black mt-2">

                  Active User

                </h2>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default Profile


