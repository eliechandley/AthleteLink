import React, { useState, useContext } from "react";
import { useNavigate } from 'react-router-dom';
import "./Auth.css";
import FormInput from "../components/FormInput";
import background from "../components/assets/bac3.jpg";
import { AuthContext } from "../context/AuthContext";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";

const Auth = () => {
    const [loginInfo, setUserInfo] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate()
      
    const [isLoading, setIsLoading] = useState(false)

    const [authErrors, setAuthErrors] = useState("")
    
    const [isErrorBoxOpen, SetErroxBoxOpen] = useState(false)

    const [success, setSuccess] = useState(true)

    const [successMessage, setSuccessMessage] = useState("")
    const [isLoginMode, setIsLoginMode] = useState(true)

    

    const closeErrorDialog = () =>{
        setIsLoginMode(true)
        SetErroxBoxOpen(false)
    };

    const [registrationInfo, setRegistrationInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    const handleAuthMode = (event) => {
        event.preventDefault()
        setIsLoginMode(prevMode => !prevMode);
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        if (!isLoginMode) {
            setRegistrationInfo(prevInfo => {
                return {
                    ...prevInfo, [name]: value
                }
            })
        } else {
            setUserInfo(prevInfo => {
                return {
                    ...prevInfo, [name]: value
                }
            });
        }
    };

    const VALIDATORS = {
        name: `^[a-zA-Z ]{2,16}$`,
        password: `^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,20}$`
    }

    const ERROR_MESSAGES = {
        fisrtName: "Should be 2-16 characters and shouldn't contain any special character!",
        lastName: "Should be 2-16 characters and shouldn't contain any special character!",
        email: "It should be a valid email address!",
        password: "Password should 8-20 characters and include at least 1 letter, 1 number and 1 special character!"
    }

    const {login} = useContext(AuthContext)

    const formSubmitHandler = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        if (isLoginMode) {
            try{
                let response = await fetch("http://localhost:8080/auth/signin", {
                    method: "POST",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(loginInfo)
                })
                const responseData = await response.json()
                if(response.ok){
                    setIsLoading(false)
                    setAuthErrors(null)
                    login(responseData.token, responseData.id)
                    navigate("/")
                }else{
                    throw new Error(responseData.message)
                }
            }
            catch(error){
                console.log(error)
                SetErroxBoxOpen(true)
                setSuccess(false)
                setIsLoading(false)
                setAuthErrors(error.message)
            }
        } else {
            try {
                let response = await fetch("http://localhost:8080/api/users/new", {
                    method: "POST",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(registrationInfo)
                })
                const responseData = await response.json()
                setIsLoading(false)
                if(response.ok){
                    setIsLoading(false)
                    setSuccess(true)
                    setAuthErrors(null)
                    setSuccessMessage(responseData.message)
                    SetErroxBoxOpen(true)
                }else{
                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                SetErroxBoxOpen(true)
                setSuccess(false)
                console.log(error.message)
                setIsLoading(false)
                setAuthErrors(error.message)
            }
        }
    };

    return (
        <React.Fragment>
        <DialogBox 
            open={isErrorBoxOpen}
            onClick={closeErrorDialog} 
            header={success ? "Welcome Athlete!" : "Something went wrong!"}
            content={success ? successMessage : authErrors} 
            
            buttonTitle1={success ? "Login": "Okay"}/>
        { isLoading && 
        <Backdrop open={isLoading}>
            <div className="sweet-loading">
                <HashLoader
                    color="#36d7b7"
                    loading= {isLoading}
                    speedMultiplier= "1.5"
                    />
            </div>
        </Backdrop>
        }
        <div className="auth_container">
            <div className="auth_card_opaque">
                <div className="pic_container">
                    <img className="pic" style={{ height: 760, width: 580, borderTopLeftRadius: 40, borderBottomLeftRadius: 40 }} src={background} alt={background} />
                </div>
                <div className="auth_info">
                    <div className="auth_form">
                        <form className="login_form">
                            <h1 className="form_header">{isLoginMode ? "LOGIN" : "REGISTER"}</h1>
                            {!isLoginMode && <>
                                <FormInput
                                    name="firstName"
                                    label="First Name"
                                    type="text"
                                    placeholder="First Name"
                                    errorMessage={ERROR_MESSAGES.fisrtName}
                                    pattern={VALIDATORS.name}
                                    value={registrationInfo.fisrtName}
                                    onChange={handleChange} />
                                <FormInput
                                    name="lastName"
                                    label="Last Name"
                                    type="text"
                                    placeholder="Last Name"
                                    errorMessage={ERROR_MESSAGES.lastName}
                                    pattern={VALIDATORS.name}
                                    value={registrationInfo.lastName}
                                    onChange={handleChange} />
                            </>}
                            <FormInput
                                name="email"
                                label="Email"
                                type="email"
                                placeholder="Email"
                                errorMessage={ERROR_MESSAGES.email}
                                value={isLoginMode ? loginInfo.email : registrationInfo.email}
                                onChange={handleChange} />
                            <FormInput
                                name="password"
                                label="Password" type="password"
                                placeholder="Pasword" errorMessage={ERROR_MESSAGES.password}
                                pattern={VALIDATORS.password} value={isLoginMode ? loginInfo.password : registrationInfo.password}
                                onChange={handleChange} />
                            <button disabled={isLoginMode ? !loginInfo.email || !loginInfo.password : !registrationInfo.email || !registrationInfo.password || !registrationInfo.firstName || !registrationInfo.lastName  }  onClick={formSubmitHandler}>{isLoginMode ? "LOGIN" : "REGISTER"}</button>
                            <button onClick={handleAuthMode}>{isLoginMode ? "SWITCH TO REGISTER" : "SWITCH TO LOGIN"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
    )
};

export default Auth