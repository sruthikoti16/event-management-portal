import React from 'react';
import './Reports.css';

const Reports = () => {
    return (
        <div className="page-container">

            <h1>Reports</h1>

            <table>
                <thead>
                    <tr>
                        <th>Report</th>
                        <th>Count</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Total Users</td>
                        <td>10</td>
                    </tr>

                    <tr>
                        <td>Total Events</td>
                        <td>5</td>
                    </tr>

                    <tr>
                        <td>Total Registrations</td>
                        <td>20</td>
                    </tr>
                </tbody>

            </table>

        </div>
    );
};

export default Reports;