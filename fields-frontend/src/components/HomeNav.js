import React, { useState, useContext, useEffect } from "react";
import "./HomeNav.css";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Avatar from '@mui/material/Avatar';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import IconButton from "@material-ui/core/IconButton";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function HomeNav() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [profileImage, setProfileImage] = useState("")

    const toggleMenu = () => {
        setIsMenuOpen(true)
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    }
    const userId = localStorage.getItem("userId")
    const { isLoggedIn, signout } = useContext(AuthContext)

    useEffect(() => {
        const fetchUser = async () => {
            let response;
            try {
                response = await fetch(`http://localhost:8080/api/users/select/${userId}`, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    }
                })
                const responseData = await response.json()
                if (response.ok) {
                    setProfileImage(responseData.photo)
                } else {
                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                console.log(error.message)
            }
        }
        fetchUser();
    }, [userId]);

    const handleSignout = () => {
        signout()
        closeMenu()
    }

    const customStyle = { display: "", top: "" }
    if (isMenuOpen) {
        customStyle.display = "flex"
        customStyle.top = 0
    } else {
        customStyle.display = "none"
        customStyle.top = ""
    };

    return (
        <nav className="home_navbar" >
            <div className="home_brand_logo">
                <h2>
                    <Link to="/">
                        <a href="#">AthleteLink</a>
                    </Link>
                </h2>
            </div>
            <div className="home_menu_icon" onClick={toggleMenu}>
                <MenuIcon sx={{ "&:hover": { color: "black" }, fontSize: 50, color: "white" }} />
            </div>
            {/* Testing */}
            <ul className="home_links_test" style={customStyle} onClick={closeMenu}>
                <li className="home_close_button">
                    <div className="home-close_button">
                        <IconButton sx={{ background: 'gray' }}>
                            <CloseIcon onClick={closeMenu} sx={{ color: "white" }} fontSize="large" />
                        </IconButton>
                    </div>
                </li>
                <li>
                    <Link to="/fields">
                        <a href="#">Fields</a>
                    </Link>
                </li>
                <li>
                    <Link to="/feed">
                        <a href="#">Feed</a>
                    </Link>
                </li>
                <li>
                    <Link to="/schedule">
                        <a href="#">Schedule</a>
                    </Link>
                </li>
                {!userId &&
                    <li>
                        <Link to="/auth">
                            <a href="#">Login</a>
                        </Link>
                    </li>
                }
                {userId &&
                    <li className="burger_signout" onClick={handleSignout}>
                        <a href="#">Logout</a>
                    </li>
                }
                <li>
                    <Link to="/profile">
                    <a href="#">Account</a>
                    </Link>
                </li>
            </ul>
            {/* Testing End */}
            <div className="home_nav_links">
                <div className="home_opacity">
                    <div className="home_block_links">
                        <ul className="home_links_nav">
                            <li>
                                <Link to="/fields">
                                    <a href="#">Fields</a>
                                </Link>
                            </li>
                            <li>
                                <Link to="/feed">
                                    <a href="#">Feed</a>
                                </Link>
                            </li>
                            <li>
                                <Link to="/schedule">
                                    <a href="#">Schedule</a>
                                </Link>
                            </li>
                            {!userId &&
                                <li>
                                    <Link to="/auth">
                                        <a>Login</a>
                                    </Link>
                                </li>}
                            {userId &&
                                <li onClick={handleSignout}>
                                    <Link>
                                        <a>Logout</a>
                                    </Link>
                                </li>}
                            <li className="home_account" style={{ float: "right" }}>
                                <Link to="/profile">
                                    {/* <AccountCircleIcon sx={{ "&:hover": { color: "black" }, color: "white", fontSize: 40 }} ></AccountCircleIcon> */}
                                    <Avatar className="home_profile_pic" src={ userId ? `http://localhost:8080/${profileImage}` : null} fontSize={40} />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    )
};