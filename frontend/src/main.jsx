import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';

import App from './App.jsx';
import Home from './components/Home.jsx';

import Dashboard from './components/Dashboard.jsx';
import Reports from './components/Reports.jsx';

import CreateEvent from './components/CreateEvent.jsx';
import AllEvents from './components/AllEvents.jsx';

import RegisteredEvents from './components/RegisteredEvents.jsx';
import EventCalendar from './components/EventCalendar.jsx';
import EventSearch from './components/EventSearch.jsx';
import EventHistory from './components/EventHistory.jsx';

import Profile from './components/Profile.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>

      <Route path="/" element={<App />} />
      <Route path="/home" element={<Home />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/reports" element={<Reports />} />

      <Route path="/create-event" element={<CreateEvent />} />
      <Route path="/all-events" element={<AllEvents />} />
      
      <Route path="/registered-events" element={<RegisteredEvents />} />

      <Route path="/calendar" element={<EventCalendar />} />
      <Route path="/event-search" element={<EventSearch />} />
      <Route path="/event-history" element={<EventHistory />} />

      <Route path="/profile" element={<Profile />} />

    </Routes>
  </BrowserRouter>
);