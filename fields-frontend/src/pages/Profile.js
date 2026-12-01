import React, { useState, useEffect } from "react";
import ProfileCard from "../components/ProfileCard";
import FullDialog from "../components/FullDialogBox";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";
import { useNavigate } from "react-router-dom";
import { set } from "date-fns";

const Profile = () => {
    const [user, setUser] = useState({})
    const [profileImage, setProfileImage] = useState("")
    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")
    const [open, setOpen] = useState(false)
    const handleOpen = () => {
        setOpen(true)
    };
    const handleClose = () => {
        setOpen(false)
    };

    const navigate = useNavigate()

    const [success, setSuccess] = useState(false)
    const [isErrorBoxOpen, setErroxBoxOpen] = useState(false)
    const [successMessage, setSuccessMessage] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [deleteUserError, setDeleteUserError] = useState("")

    const closeErrorDialog = () => {
        setErroxBoxOpen(false)
    };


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
                    setUser(responseData)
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


    const handleSubmit = async (e) => {
        setIsLoading(true)
        setOpen(false)
        e.preventDefault()
        let response;
        try {
            response = await fetch(`http://localhost:8080/api/users/edit/${userId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            })
            const responseData = await response.json()
            if (response.ok) {
                setIsLoading(false)
                setSuccess(true)
                setErroxBoxOpen(true)
                setSuccessMessage(responseData.message)
                setDeleteUserError(null)
                localStorage.removeItem("userId")
                localStorage.removeItem("token")
                localStorage.removeItem("userData")
                navigate("/")
            } else {
                throw new Error(responseData.message)
            }

        }
        catch (error) {
            setIsLoading(false)
            setSuccess(false)
            setDeleteUserError(error.message)
            setSuccess(null)
            setErroxBoxOpen(true)
            console.log(error.message)
        }

    };

    return (
        <>
            <FullDialog
                title="Warning!"
                content="Are you sure you want to continue?"
                open={open}
                onClick={handleSubmit}
                onCancel={handleClose}
                firstButtonTitle="No"
                secondButtonTitle="Yes"
            />
            <DialogBox
                open={isErrorBoxOpen}
                onClick={closeErrorDialog}
                header={success ? "Success!" : "Something went wrong!"}
                content={success ? successMessage : deleteUserError}
                buttonTitle1={"Okay"} />
            {isLoading &&
                <Backdrop open={isLoading}>
                    <div className="sweet-loading">
                        <HashLoader
                            color="#36d7b7"
                            loading={isLoading}
                            speedMultiplier="1.5"
                        />
                    </div>
                </Backdrop>
            }
            {user &&
                <ProfileCard
                    src={`http://localhost:8080/${profileImage}`}
                    firstName={user.firstName}
                    lastName={user.lastName}
                    email={user.email}
                    date={new Date(user.createdOn).toDateString()}
                    onClick={handleOpen}
                />
            }
        </>
    )
}

export default Profile