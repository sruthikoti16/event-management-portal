import React, { useEffect, useState } from 'react';
import './Home.css';
import { apibaseurl, callApi } from '../lib';

import ProgressBar from './ProgressBar';
import Profile from './Profile';
import UserManager from './UserManager';

import CreateEvent from './CreateEvent';
import AllEvents from './AllEvents';
import Dashboard from './Dashboard';
import RegisteredEvents from './RegisteredEvents';
import EventCalendar from './EventCalendar';
import EventSearch from './EventSearch';
import EventHistory from './EventHistory';
import Reports from './Reports';

const Home = () => {

    const [fullname, setFullname] = useState("");
    const [isProgress, setIsProgress] = useState(false);
    const [menuList, setMenuList] = useState([]);
    const [activeComponent, setActiveComponent] = useState(null);
    const [activeMenu, setActiveMenu] = useState(0);

    useEffect(() => {

        const storedtoken = localStorage.getItem("token");

        if (!storedtoken) {

            logout();
        }
        else {

            setIsProgress(true);

            callApi(
                "GET",
                apibaseurl + "/authservice/uinfo",
                null,
                null,
                loadUinfo,
                storedtoken
            );
        }

    }, []);

    function loadUinfo(res) {

        setIsProgress(false);

        console.log(res);

        if (res.code !== 200)
            return;

        setFullname(res.fullname);

        setMenuList(res.menulist || []);
    }

    function logout() {

        localStorage.clear();

        window.location.replace("/");
    }

    function loadModule(module) {

        setActiveMenu(module.id);

        const componentMap = {

            1: <Dashboard />,

            2: <CreateEvent />,

            3: <AllEvents />,

            5: <Profile logout={logout} />,

            6: <RegisteredEvents />,

            7: <EventCalendar />,

            8: <EventSearch />,

            9: <EventHistory />,

            10: <Reports />,

            11: <UserManager logout={logout} />

        };

        setActiveComponent(componentMap[module.id]);
    }

    return (

        <div className='home'>

            <div className='home-header'>

                <div className='header-left'>

                    <img
                        src="/logo.png"
                        alt=''
                        className='logo'
                    />

                    <h2 className='portal-title'>
                        Event Management Portal
                    </h2>

                </div>

                <div className='info'>

                    <span>{fullname}</span>

                    <img
                        src="/shutdown.png"
                        alt=''
                        className='logout-icon'
                        onClick={() => logout()}
                    />

                </div>

            </div>

            <div className='home-workspace'>

                <div className='home-menus'>

                    <ul>

                        {menuList.map((m) => (
    <li
        key={m.id}
        className={activeMenu === m.id ? 'active' : ''}
        onClick={() => loadModule(m)}
    >
        <span>
            {m.menuName}
        </span>
    </li>
))}

                    </ul>

                </div>

                <div className='home-content'>

                    {activeComponent ||

                        <div className='welcome-box'>

                            <img
                                src="/logo.png"
                                alt=''
                                className='welcome-logo'
                            />

                            <h1>
                                Welcome to Event Management Portal
                            </h1>

                            <p>
                                Manage events, registrations, calendars and reports easily.
                            </p>

                        </div>

                    }

                </div>

            </div>

            <div className='home-footer'>

                Copyright © 2026. All rights reserved.

            </div>

            <ProgressBar isProgress={isProgress} />

        </div>
    );
}

export default Home;