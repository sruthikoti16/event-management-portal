import React, { useEffect, useState } from "react";
import { callApi, apibaseurl } from "../lib";
import "./Dashboard.css";

const Dashboard = () => {

    const [events, setEvents] = useState([]);

    useEffect(() => {
        loadEvents();
    }, []);

    function loadEvents() {
        callApi(
            "GET",
            apibaseurl + "/events/",
            null,
            null,
            (data) => {
                setEvents(data);
            }
        );
    }

    return (
        <div className="dashboard-container">

            <h1>Event Management Dashboard</h1>

            <div className="dashboard-cards">

                <div className="card">
                    <h3>Total Users</h3>
                    <p>6</p>
                </div>

                <div className="card">
                    <h3>Total Events</h3>
                    <p>{events.length}</p>
                </div>

                <div className="card">
                    <h3>Upcoming Events</h3>
                    <p>{events.length}</p>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;