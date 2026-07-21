import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { FaPhoneAlt, FaRegEdit, FaSave } from "react-icons/fa";
import Swal from "sweetalert2";
import NavBar from "../common/NavBar";

const Profile = () => {
    const [profile, setProfile] = useState({});
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
        try {
            const res = await api.get("user/profile/");
            setProfile(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const res = await api.put("user/profile/", profile);

            setProfile(res.data);

            Swal.fire({
                title: "Save Successful!",
                icon: "success",
                draggable: true
            });
        } catch (error) {
            console.log(error);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center mt-20">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <>
            <NavBar />
            <div className="min-h-screen bg-base-200 py-10 px-4 mt-18">
                <div className="max-w-6xl mx-auto">

                    <div className="mb-8">
                        <h1 className="text-5xl font-bold">My Profile</h1>
                        <p className="text-gray-500 mt-2">
                            Manage your personal information
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Left Card */}
                        <div className="card bg-base-100 shadow-md">
                            <div className="card-body items-center text-center">

                                <div className="w-36 h-36 rounded-full bg-black text-white flex items-center justify-center text-6xl font-bold uppercase">
                                    {profile?.username
                                        ?.split(" ")
                                        .map((name) => name[0])
                                        .join("")}
                                </div>

                                <h2 className="text-4xl font-bold mt-5">
                                    {profile?.username}
                                </h2>

                                <p className="text-gray-500">
                                    {profile?.email}
                                </p>

                                <div className="flex items-center gap-2 mt-4">
                                    <FaPhoneAlt />
                                    <span>{profile?.phone}</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="lg:col-span-2 card bg-base-100 shadow-md">
                            <div className="card-body">

                                <form onSubmit={handleUpdate}>

                                    <h2 className="text-3xl font-bold">
                                        Personal Information
                                    </h2>

                                    <div className="divider"></div>

                                    {/* Username */}
                                    <div className="form-control mb-5">
                                        <label className="label">
                                            <span className="label-text">
                                                Username
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            name="username"
                                            value={profile?.username || ""}
                                            onChange={handleChange}
                                            className="input input-bordered"
                                            readOnly
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="form-control mb-5">
                                        <label className="label">
                                            <span className="label-text">
                                                Email
                                            </span>
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            value={profile?.email || ""}
                                            onChange={handleChange}
                                            className="input input-bordered"
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div className="form-control mb-8">
                                        <label className="label">
                                            <span className="label-text">
                                                Phone
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            name="phone"
                                            value={profile?.phone || ""}
                                            onChange={handleChange}
                                            className="input input-bordered"
                                        />
                                    </div>

                                    <button className="btn btn-neutral">
                                        <FaSave />
                                        Save Changes
                                    </button>

                                </form>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Profile;