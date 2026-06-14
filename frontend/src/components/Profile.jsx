import { useEffect, useState } from "react";
import { apibaseurl, callApi, imgurl } from "../lib";
import './Profile.css';
import ProgressBar from "./ProgressBar";

const Profile = ({ logout }) => {

    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [isProgress, setIsProgress] = useState(false);

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            logout?.();
            return;
        }

        setIsProgress(true);

        callApi(
            "GET",
            apibaseurl + "/authservice/profile",
            null,
            null,
            handleResponse,
            token
        );

    }, []);

    function handleResponse(res) {

        console.log("PROFILE RESPONSE:", JSON.stringify(res, null, 2));

        setIsProgress(false);
        setLoading(false);

        if (!res || res.code !== 200) {
            setError(res?.message || "Failed to load profile");
            return;
        }

        const u =
            res.user?.[0] ||
            res.user ||
            res.data?.user ||
            res.data ||
            null;

        const r =
            res.user?.[1] ||
            res.role ||
            res.data?.role ||
            null;

        if (!u) {
            setError("User data is missing from API response");
            return;
        }

        setUser(u);
        setRole(r);
    }

    // Role ID -> Role Name
    const getRoleName = (roleId) => {
        switch (roleId) {
            case 1:
                return "ADMIN";
            case 2:
                return "ORGANIZER";
            case 3:
                return "USER";
            default:
                return "UNKNOWN";
        }
    };

    if (loading) return <h3>Loading profile...</h3>;

    if (error) return <h3 style={{ color: "red" }}>{error}</h3>;

    if (!user) return <h3>No profile data found</h3>;

    return (
        <div className="profile">

            <div className="profile-card">

                <div className="profile-top">

                    <img src={imgurl + "user.png"} alt="user" />

                    <div>
                        <h2>{user?.name}</h2>
                        <p>{getRoleName(user?.role)}</p>
                    </div>

                </div>

                <div className="profile-details">

                    <div className="profile-row">
                        <span>Name</span>
                        <strong>{user?.name}</strong>
                    </div>

                    <div className="profile-row">
                        <span>Email</span>
                        <strong>{user?.email}</strong>
                    </div>

                    <div className="profile-row">
                        <span>Role</span>
                        <strong>{getRoleName(user?.role)}</strong>
                    </div>

                    <div className="profile-row">
                        <span>Status</span>
                        <strong>
                            {user?.status === 1 ? "Active" : "Inactive"}
                        </strong>
                    </div>

                </div>

            </div>

            <ProgressBar isProgress={isProgress} />

        </div>
    );
};

export default Profile;