 import {
    FaHome,
    FaBuilding,
    FaRobot,
    FaUser,
    FaSignOutAlt
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "./Sidebar.css";

function Sidebar(){

    return(

        <aside className="sidebar">

            <div className="logo">

                AI Business OS

            </div>

            <nav>

                <Link to="/dashboard">
                    <FaHome/>
                    Dashboard
                </Link>

                <Link to="/businesses">
                    <FaBuilding/>
                    Businesses
                </Link>

                <Link to="/ai">
                    <FaRobot/>
                    AI Assistant
                </Link>

                <Link to="/profile">
                    <FaUser/>
                    Profile
                </Link>

                <Link to="/login">
                    <FaSignOutAlt/>
                    Logout
                </Link>

            </nav>

        </aside>

    );

}

export default Sidebar;