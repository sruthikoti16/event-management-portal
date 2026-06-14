
import React, { useEffect, useState } from "react";
import { callApi, apibaseurl } from "../lib";
import "./EventCalendar.css";

const EventCalendar = () => {

    const [events, setEvents] = useState([]);
    const [selectedDate, setSelectedDate] = useState("");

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

    const filteredEvents =
        selectedDate === ""
            ? events
            : events.filter(
                  (event) => event.eventDate === selectedDate
              );

    return (
        <div className="page-container">

            <h1>Event Calendar</h1>

            <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
            />

            <table>

                <thead>
                    <tr>
                        <th>Event Name</th>
                        <th>Date</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredEvents.map((event) => (
                        <tr key={event.id}>
                            <td>{event.eventName}</td>
                            <td>{event.eventDate}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default EventCalendar;

