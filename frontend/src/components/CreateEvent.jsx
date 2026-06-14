
import React, { useState } from 'react';
import { callApi, apibaseurl } from '../lib';
import './CreateEvent.css';

const CreateEvent = () => {

    const [eventData, setEventData] = useState({
        eventName: "",
        eventDate: "",
        eventTime: "",
        location: ""
    });

    function handleInput(e) {
        const { name, value } = e.target;

        setEventData({
            ...eventData,
            [name]: value
        });
    }
function saveEvent() {

    console.log("Sending Data:", eventData);

    callApi(
        "POST",
        "http://localhost:5000/events",
        eventData,
        null,
        (res) => {
            console.log("MongoDB Response:", res);
        }
    );

    callApi(
        "POST",
        "http://localhost:8000/events",
        eventData,
        null,
        (res) => {
            console.log("PostgreSQL Response:", res);
            saveResponse(res);
        }
    );
}

    function saveResponse(res) {

        console.log(res);
        alert("Event Created Successfully");

        setEventData({
            eventName: "",
            eventDate: "",
            eventTime: "",
            location: ""
        });
    }

    return (
        <div className="create-event-container">

            <h1>Create Event</h1>

            <div className="event-form">

                <input
                    type="text"
                    placeholder="Event Name"
                    name="eventName"
                    value={eventData.eventName}
                    onChange={handleInput}
                />

                <input
                    type="date"
                    name="eventDate"
                    value={eventData.eventDate}
                    onChange={handleInput}
                />

                <input
                    type="time"
                    name="eventTime"
                    value={eventData.eventTime}
                    onChange={handleInput}
                />

                <input
                    type="text"
                    placeholder="Location"
                    name="location"
                    value={eventData.location}
                    onChange={handleInput}
                />

                <button onClick={saveEvent}>
                    Create Event
                </button>

            </div>

        </div>
    );
};

export default CreateEvent;
