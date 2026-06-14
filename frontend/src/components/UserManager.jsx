import React, { useEffect, useRef, useState } from 'react';
import './UserManager.css';
import ProgressBar from './ProgressBar';
import { apibaseurl, callApi, imgurl } from '../lib';

const UserManager = ({ logout }) => {

    const [data, setData] = useState(null);
    const [token, setToken] = useState("");
    const [isProgress, setIsProgress] = useState(false);
    const [activePage, setActivePage] = useState(0);
    const [showPopup, setShowPopup] = useState(false);

    const contentDiv = useRef();
    const fname = useRef();

   const [userData, setUserData] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
    role: 1,
    status: 1
});

    const [errorData, setErrorData] = useState({});
    const [rolesData, setRolesData] = useState([]);

    // ================= INIT =================
    useEffect(() => {

        const storedtoken = localStorage.getItem("token");

        if (!storedtoken) {
            logout?.();
            return;
        }

        setToken(storedtoken);

        loadUsers(1, storedtoken);

    }, []);

    // ================= LOAD USERS =================
    function loadUsers(page, tok = token) {

        setIsProgress(true);
        setActivePage(page - 1);

        callApi(
            "GET",
            apibaseurl + "/authservice/getallusers/" + page + "/10",
            null,
            null,
            loadUsersHandler,
            tok
        );
    }

    function loadUsersHandler(res) {

        setIsProgress(false);

         console.log("FIRST USER:", res.users[0]);

        if (!res || res.code !== 200) {
            alert(res?.message || "Failed to load users (API error)");
            setData(null);
            return;
        }

        setData(res);
        setRolesData(res.roles || []);
    }

    // ================= INPUT =================
    function handleInput(e) {
        const { name, value } = e.target;

        setUserData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    // ================= ADD USER =================
    function addUser() {

        setErrorData({});

        setUserData({
    id: "",
    name: "",
    email: "",
    password: "",
    role: 1,
    status: 1
});

        setShowPopup(true);

        setTimeout(() => fname.current?.focus(), 100);
    }

    // ================= EDIT USER =================
    function editUser(id) {

        setIsProgress(true);

        callApi(
            "GET",
            apibaseurl + "/authservice/getuser/" + id,
            null,
            null,
            editUserHandler,
            token
        );
    }

    function editUserHandler(res) {

        setIsProgress(false);

        if (!res || res.code !== 200) {
            alert(res?.message || "Failed to load user");
            return;
        }

        setUserData(res.user);

        setShowPopup(true);

        setTimeout(() => fname.current?.focus(), 100);
    }

    // ================= DELETE =================
    function deleteUser(id) {

        if (!confirm("Delete this user?")) return;

        setIsProgress(true);

        callApi(
            "DELETE",
            apibaseurl + "/authservice/deleteuser/" + id,
            null,
            null,
            deleteUserHandler,
            token
        );
    }

    function deleteUserHandler(res) {

        setIsProgress(false);

        alert(res.message);

        loadUsers(activePage + 1);
    }

    // ================= VALIDATION =================
    function validateData() {

        let errors = {};

       if (!userData.name) errors.name = true;
        if (!userData.email) errors.email = true;
        if (!userData.password && userData.id === "") errors.password = true;

        setErrorData(errors);

        return Object.keys(errors).length > 0;
    }

    // ================= SAVE =================
    function saveUser() {

        if (validateData()) return;

        setIsProgress(true);

        const url =
            userData.id === ""
                ? "/authservice/saveuser"
                : "/authservice/updateuser/" + userData.id;

        const method = userData.id === "" ? "POST" : "PUT";

        callApi(
            method,
            apibaseurl + url,
            userData,
            null,
            saveUserHandler,
            token
        );
    }

    function saveUserHandler(res) {

        setIsProgress(false);

        alert(res.message);

        if (!res || res.code !== 200) return;

        setShowPopup(false);

        loadUsers(activePage + 1);
    }

    // ================= UI =================
    return (
        <div className='umanager'>

            <div className='umanager-header'>
                <h2>User Manager</h2>
                <button onClick={addUser}>+ Add User</button>
            </div>

            <div className='umanager-content'>
                <table>
                    <thead>
                        <tr>
                            <th>S#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data?.users?.length > 0 ? (
                            data.users.map((user, index) => (
                                <tr key={user.id}>
                                    <td>{index + 1}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
    <button onClick={() => editUser(user.id)}>
        Edit
    </button>

    <button onClick={() => deleteUser(user.id)}>
        Delete
    </button>
</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">No users found</td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>

            

            {showPopup && (
                <div className='overlay'>
                    <div className='popup'>
                        <span className='close' onClick={() => setShowPopup(false)}>
                            &times;
                        </span>

                        <h3>{userData.id === "" ? "New User" : "Update User"}</h3>

                        <label>Full Name</label>
                        <input
                            ref={fname}
                            name="name"
                            value={userData.name}
                            onChange={handleInput}
                        />

                        <label>Email</label>
                        <input
                            name="email"
                            value={userData.email}
                            onChange={handleInput}
                        />

                       

                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={userData.password}
                            onChange={handleInput}
                        />

                        <button onClick={saveUser}>
                            {userData.id === "" ? "Save" : "Update"}
                        </button>
                    </div>
                </div>
            )}

            <ProgressBar isProgress={isProgress} />

        </div>
    );
};

export default UserManager;