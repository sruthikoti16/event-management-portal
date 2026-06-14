
import React, { useEffect, useState } from "react";
import { callApi, apibaseurl } from "../lib";
import "./EventSearch.css";

const EventSearch = () => {

    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadEvents();
    }, []);

    function loadEvents() {
        callApi(
            "GET",
            apibaseurl + "/events/",
            null,
            null,
            (data) => setEvents(data)
        );
    }

    const filteredEvents = events.filter(
        (event) =>
            event.eventName
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            event.location
                .toLowerCase()
                .includes(search.toLowerCase())
    );

    return (
        <div className="event-search">

            <h1>Event Search</h1>

            <input
                type="text"
                placeholder="Search by Event Name or Location"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Event Name</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Location</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredEvents.map((event) => (
                        <tr key={event.id}>
                            <td>{event.id}</td>
                            <td>{event.eventName}</td>
                            <td>{event.eventDate}</td>
                            <td>{event.eventTime}</td>
                            <td>{event.location}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default EventSearch;
