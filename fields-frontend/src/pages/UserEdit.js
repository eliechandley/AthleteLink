import React, {useState, useEffect, useCallback} from "react";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import "./UserEdit.css";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Avatar, Button, IconButton } from "@mui/material";
import UploadIcon from '@mui/icons-material/Upload';
import ClearIcon from '@mui/icons-material/Clear';
import CancelIcon from '@mui/icons-material/Cancel';
import { grey } from '@mui/material/colors';
import { useNavigate } from "react-router-dom";
import FullDialog from "../components/FullDialogBox";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";


const theme = createTheme({
    typography: {
        fontFamily: [
            'Bai Jamjuree',
            'sans-serif',
        ].join(','),
    },
});

const UserEdit = () => {
    const color = grey[800]
    const navigate = useNavigate()

    const handleCancel = ()=>{
        navigate(-1)
    };

    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")
    const [profileImage, setProfileImage]= useState("")
    const [open, setOpen] = useState(false)
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [description, setDescription] = useState("")
    const [password, setPassword] = useState("")
    const [selectedPhoto, setSelectedPhoto]= useState(null)
    
    const clearPhotoSelection = () =>{
        setSelectedPhoto(null)
    }

    const handlePhotoChange = (e) =>{
        setSelectedPhoto(e.target.files[0])
    };

    const [isLoading, setIsLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [editErrors, setEditErros] = useState(null)
    const [successMessage, setSuccessMessage] = useState(null)
    const [isErrorBoxOpen, setErroxBoxOpen] = useState(false)

    const closeErrorDialog = () => {
        setErroxBoxOpen(false)
    }

    console.log(description)


    const handleOpen = () =>{
        setOpen(true)
    };

    const handleClose = () =>{
        setOpen(false)
    };

    const handleFirstNameChange = (e) => {
        setFirstName(e.target.value)
    };

    const handlelastNameChange = (e) => {
        setLastName(e.target.value)
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
    };

    const handleDescriptionChange = (e) => {
        setDescription(e.target.value)
    };

    const handlePasswordlChange = (e) => {
        setPassword(e.target.value)
    };

    const handleSubmit = useCallback(async(event)=>{
            setIsLoading(true)
            event.preventDefault()
            handleClose()
            const formData = new FormData()
            formData.append("firstName", firstName)
            formData.append("lastName", lastName)
            selectedPhoto && formData.append("photo", selectedPhoto)
            description && formData.append("description", description)
            formData.append("email", email)
            password && formData.append("password", password)
            console.log(formData)
            let response;
            try{
                response = await fetch(`http://localhost:8080/api/users/edit/${userId}`, {
                    method: "PATCH",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                    body: formData
                })
                const responseData = await response.json()
                if(response.ok){
                    setErroxBoxOpen(true)
                    console.log(responseData.message)
                    setIsLoading(false)
                    setSuccess(true)
                    setSuccessMessage(responseData.message)
                }else{
                    throw new Error(responseData.message)
                }
            }
            catch(error){
                console.log(error.message)
                setIsLoading(false)
                setErroxBoxOpen(true)
                setEditErros(error.message)
                setSuccessMessage(null)
                setSuccess(false)
            }
            window.location.reload()
    }, [email, description, firstName, lastName, password, selectedPhoto, token, userId]);
    

    useEffect(() => {
        const fetchUser = async () => {
            let response;
            try{
                response = await fetch(`http://localhost:8080/api/users/select/${userId}`, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    }
                })
                const responseData = await response.json()
                if(response.ok){
                    console.log(responseData)
                    setFirstName(responseData.firstName)
                    setLastName(responseData.lastName)
                    setEmail(responseData.email)
                    setDescription(responseData.description)
                    setProfileImage(responseData.photo)
                }else{
                    throw new Error(responseData.message)
                }
            }
            catch(error){
                console.log(error.message)
            }
        }
        fetchUser();
    }, [userId, profileImage]);


    return (
        <ThemeProvider theme={theme}>
            <FullDialog
                open={open}
                onClose={handleClose}
                title="Warning!"
                content="Are you sure you want to continue?"
                onClick={handleSubmit}
                onCancel={handleClose}
                firstButtonTitle="No"
                secondButtonTitle="Yes"
            />
             <DialogBox
                open={isErrorBoxOpen}
                onClick={closeErrorDialog}
                header={success ? "Way to go!" : "Something went wrong!"}
                content={success ? successMessage : editErrors}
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
            {!isLoading &&
        <div className="user_edit_container">
            <div className="user_edit_header">
                <Avatar src={`http://localhost:8080/${profileImage}`} sx={{width: 80, height: 80, marginBottom: 2}}/>
                <div className="user_photo_section_box">
                <Button  color="secondary" variant="outlined" component="label" endIcon={<UploadIcon/>}>Upload
                <input hidden onChange={handlePhotoChange} accept="image/*" type="file"/>
                </Button>
                {selectedPhoto &&
                <>
                <div className="user_photo_name">
                    <p>{selectedPhoto.name}</p>
                </div>
                <div className="user_photo_name">
                    <IconButton sx={{height: 45, width: 45}} onClick={clearPhotoSelection}>
                        <ClearIcon></ClearIcon>
                    </IconButton>
                </div>
                </>
                }
                </div>
            </div>
            <div className="user_edit_info">
                <TextField focused sx={{'&.Mui-focused': {color: "black"}}} onChange={handleFirstNameChange} value={firstName} type="text" label="First Name" color="success" variant="standard"/>
                <TextField focused sx={{'&.Mui-focused': {color: "black"}}} onChange={handlelastNameChange} value={lastName} type="text" label="Last Name" color="success" variant="standard"/>
                <TextField focused sx={{'&.Mui-focused': {color: "black"}}} onChange={handleDescriptionChange} value={description} type="text" label="Description" color="success" variant="standard"/>
                <TextField focused sx={{'&.Mui-focused': {color: "black"}}} onChange={handleEmailChange} value={email}  type="email" label="Email" color="success" variant="standard"/>
                <TextField focused sx={{'&.Mui-focused': {color: "black"}}} onChange={handlePasswordlChange} value={password}  type="password" label="Password" color="success" variant="standard"/>
            </div> 
            <div className="user_edit_request">
                <Button onClick={handleCancel} size="large" color="error" variant="outlined">Cancel</Button>
                <Button onClick={handleOpen}  size="large" color="success" variant="outlined">Submit</Button>
            </div>
        </div> 
            }
        </ThemeProvider>
    )
}

export default UserEdit