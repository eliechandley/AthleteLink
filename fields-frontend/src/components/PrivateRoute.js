import {useContext} from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate} from "react-router-dom";


const PrivateRoute = ({children}) => {
    // const token = localStorage.getItem("userData".token)
    const localToken = JSON.parse(localStorage.getItem("userData"))
    const {isLoggedIn} = useContext(AuthContext)
   
    return (
        localToken ? children : <Navigate to="/auth"/>
    ) 
};

export default PrivateRoute
