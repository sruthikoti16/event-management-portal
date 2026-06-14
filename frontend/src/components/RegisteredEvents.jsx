import React from 'react';
import './RegisteredEvents.css';

const RegisteredEvents = () => {
    return (
        <div className="registered-events">
            <h1>Registered Events</h1>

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
                    <tr>
                        <td>1</td>
                        <td>AI Workshop</td>
                        <td>10-06-2026</td>
                        <td>10 AM</td>
                        <td>Vijayawada</td>
                    </tr>

                    <tr>
                        <td>2</td>
                        <td>Hackathon</td>
                        <td>17-06-2026</td>
                        <td>9 AM</td>
                        <td>Guntur</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default RegisteredEvents;