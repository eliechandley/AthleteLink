import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { IconButton } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { Link } from "react-router-dom";

import Map from "../components/Map";
import "./Field.css";

const Field = () => {
    const { id } = useParams()
    const [isLoading, setIsLoading] = useState(false)
    const [fieldInfo, setFieldInfo] = useState([])
    const [geolocation, setgeolocation] = useState(null)
    const [activities, setActivities] = useState([])


    const [center, setCenter] = useState({
        lat: 44,
        lng: -80,
    })

    useEffect(() => {
        const fetchInfo = async () => {
            setIsLoading(true)
            let response
            try {
                response = await fetch(`http://localhost:8080/api/soccer/fields/field/${id}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    }
                })
                const responseData = await response.json()
                if (response.ok) {
                    setFieldInfo(responseData)
                    setIsLoading(false)
                } else {
                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                console.log(response.message)
                setIsLoading(false)
            }
        }
        fetchInfo();
    }, [])

    const address = `${fieldInfo.name}, ${fieldInfo.city}, ${fieldInfo.state}, ${fieldInfo.zip}`

    // useEffect(() =>{
    //     const fetchGeolocation = async(address) =>{
    //             const geocoder = new window.google.maps.Geocoder();
    //             await geocoder.geocode({address: address}, (results) =>{
    //                 if (status == "OK"){
    //                     setgeolocation(results[0].geometry.location)
    //                 }else{
    //                     console.log(`Error in geocoding location:, ${status}`)
    //                 }
    //             })
    //     }
    //     fetchGeolocation();
    // }, [])


    return (
        <>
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

            <div className="main_container_map_field">
                <div className="field_info_section">
                    <div className="field_info_location">
                        <h4>Field Info</h4>
                        <hr className="horizontal_rule"></hr>
                        <h5> Name: {fieldInfo.name}</h5>
                        <h5> City: {fieldInfo.city}</h5>
                        {fieldInfo.street && (<h5> Address: {fieldInfo.street}</h5>)}
                        <h5> State: {fieldInfo.state}</h5>
                        <h5> Zip code: {fieldInfo.zip}</h5>
                    </div>
                    <div className="field_info_activities">
                        <h4>Activities</h4>
                        <hr className="horizontal_rule"></hr>
                        <table className="activity_table">
                            <tr>
                                <th>Organizer</th>
                                <th>Type</th>
                                <th>Date</th>
                            </tr>
                            <tr>
                                <td>James Patterson</td>
                                <td>Pick Up Game</td>
                                <td>03/7/2023 4:00 PM</td>
                            </tr>
                            <tr>
                                <td>Hendricks Agbo</td>
                                <td>Training</td>
                                <td>03/8/2023 5:00 PM</td>
                            </tr>
                            <tr>
                                <td>Cobb Adebayo</td>
                                <td>Private</td>
                                <td>03/9/2023 2:00 PM</td>
                            </tr>
                        </table>
                    </div>
                    <div className="add_button_sec">
                        <Link to="/schedule">
                            <IconButton sx={{background: "#EEEEEE"}}>
                                <AddIcon fontSize="large"/>
                            </IconButton>
                        </Link>
                    </div>
                </div>
                <div className="map_container_box">
                    <Map zoom={10}
                        center={{ lat: 40.6400029, lng: -73.6308047 }}
                    />
                </div>
            </div>
        </>
    )
};

export default Field