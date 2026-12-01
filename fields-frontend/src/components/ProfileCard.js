import React from "react";
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from "@mui/material";
import { height } from "@mui/system";
import "./ProfileCard.css";
import { Link } from "react-router-dom";


const ProfileCard = (props) => {
    const {firstName, onClick, lastName, email, date, src} = props
    return (
        <div className="profile_container">
            <div className="profile_text">
                <h3>Profile</h3>
            </div>
            <div className="profile_picture_container">
                <div className="profile_picture_box">
                <Avatar src={src} sx={{width: 80, height: 80}}/>
                </div>
                <div className="profile_info">
                    <p>{firstName} {lastName}</p>
                    <p>{email}</p>
                </div>
                <div className="profile_options">
                <Stack direction="row" spacing={1}>
                <Link to="/user/edit">
                    <IconButton>
                        <EditIcon />
                    </IconButton>
                    </Link>
                    <IconButton onClick={onClick}>
                        <DeleteIcon />
                    </IconButton>
                </Stack>
                </div>
            </div>
            <div className="profile_description_box">
            <hr></hr>
                <p>Here to connect, compete, and play.</p>
                <p> Joined: {date}</p>
             <hr></hr>   
            </div>
        </div>
    )
}

export default ProfileCard