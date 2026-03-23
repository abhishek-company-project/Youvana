import React, { useState } from "react";
import api from "../api/api";

export default function Login() {

    const [formdata, setformdata] = useState({})
    const [message, setmessage] = useState("")
    const [isSuccess, setIsSuccess] = useState(null);

    function handleinput(e) {
        // console.log(e.target.value)
        // console.log(e.target.name)
        const { value, name } = e.target

        setformdata((prev) => ({ ...prev, [name]: value }))


    }
    async function handleSubmit(e) {
        e.preventDefault();

        console.log(formdata);

        try {
            const response = await api.post("/auth/login", formdata);

            console.log("Success:", response.data);
            if (response.data) {
                setmessage(response.data.message)
                setIsSuccess(response.data.status); // ✅ success
            }

        } catch (error) {
            console.log("Error:", error.response?.data);
            if (error.response.data) {
                setmessage(error.response.data.message)
                setIsSuccess(response.data.status); // ❌ error
            }
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold text-pink-600">Youvana</h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Welcome back to your beauty space
                    </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            onChange={handleinput}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                onChange={handleinput}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400"
                            />

                            <button
                                type="button"
                                className="absolute right-3 top-2 text-sm text-pink-500"
                            >
                                Show
                            </button>
                        </div>
                    </div>

                    {/* Static Message Example */}
                    {
                        message && (
                            <div
                                className={`p-2 rounded text-sm font-medium ${isSuccess
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                            >
                                {message}
                            </div>
                        )
                    }


                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full bg-pink-500 text-white py-2 rounded-lg font-semibold hover:bg-pink-600"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );
}