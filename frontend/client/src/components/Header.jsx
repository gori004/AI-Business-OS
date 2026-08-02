 import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";
import "./Header.css";

function Header({ onAddBusiness }) {

    return (

        <header className="header">

            <div className="header-left">

                <h1>Dashboard</h1>

                <div className="search-box">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search businesses..."
                    />

                </div>

            </div>

            <div className="header-right">

                <button className="notification">

                    <FaBell />

                </button>

                <button
                    onClick={onAddBusiness}
                >
                    + Add Business
                </button>

                <div className="profile-box">

                    <FaUserCircle className="avatar"/>

                    <span>Golu</span>

                </div>

            </div>

        </header>

    );

}

export default Header;