
import React, { useEffect, useState } from "react";
import { callApi, apibaseurl } from "../lib";
import "./AllEvents.css";

const AllEvents = () => {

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
            loadResponse
        );
    }

    function loadResponse(data) {
        console.log(data);
        setEvents(data);
    }

    return (
        <div className="all-events">

            <h1>All Events</h1>

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Event Name</th>
                        <th>Event Date</th>
                        <th>Event Time</th>
                        <th>Location</th>
                    </tr>
                </thead>

                <tbody>

                    {events.length > 0 ? (
                        events.map((event) => (
                            <tr key={event.id}>
                                <td>{event.id}</td>
                                <td>{event.eventName}</td>
                                <td>{event.eventDate}</td>
                                <td>{event.eventTime}</td>
                                <td>{event.location}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No Events Found</td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
};

export default AllEvents;

