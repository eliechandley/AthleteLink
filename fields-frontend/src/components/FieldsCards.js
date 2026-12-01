import React from "react";
import "./FieldsCards.css";
import PlaceIcon from "@mui/icons-material/Place";
import IconButton from "@material-ui/core/IconButton";
import { Link } from "react-router-dom";
import Button from "@material-ui/core/Button";
import { ThemeProvider, createTheme } from '@mui/material/styles';
// import soccer from "./soccer.jpg";
// import { Icon } from '@iconify-icon/react';
const theme = createTheme({
    typography: {
      fontFamily: [
        'Bai Jamjuree',
        'sans-serif',
      ].join(','),
    },
  });

const FieldsCards = (props) => {
        const {name, city, state, zip, id} = props
       
    return (
        <ThemeProvider theme={theme}>
            <div className="card_box">
                <div className="opaque">
                    <div className="after_opaque">
                        <div className="card_header">
                            <div className="card_brand_info">
                                <p>AthleteLink</p>
                            </div>
                            <div className="live_icon">
                            </div>
                        </div>
                        <div className="card_description">
                            <div className="field_name">
                                <p>{name}</p>
                            </div>
                            <div className="field_city">
                                <p>{city}, {state}</p>
                            </div>
                            <div className="field_zip">
                                <p>{zip}</p>
                            </div>
                        </div>
                        <div className="card_footer">
                            <div className="direction_icon">
                                <IconButton onClick={()=> window.open(`https://www.google.com/maps/place/${name}, ${city}, ${state}, ${zip}`, "_blank")}>
                                    <PlaceIcon sx={{ color: "black" }} fontSize="large" />
                                </IconButton>
                            </div>
                                <Button component={Link} to="/schedule" sx={{"&:hover": { color: "black"}}} className="schedule">Schedule</Button>
                        </div>
                    </div>
                </div>
            </div>
        </ThemeProvider>
    )
}

export default FieldsCards