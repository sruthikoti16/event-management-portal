import React from 'react';
import './EventHistory.css';

const EventHistory = () => {
    return (
        <div className="event-history">
            <h1>Event History</h1>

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
                        <td>Web Development Workshop</td>
                        <td>10-01-2026</td>
                        <td>10 AM</td>
                        <td>Vijayawada</td>
                    </tr>

                    <tr>
                        <td>2</td>
                        <td>Java Seminar</td>
                        <td>20-02-2026</td>
                        <td>11 AM</td>
                        <td>Guntur</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default EventHistory;