import React, { useState} from "react";
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { FormControl, MenuItem, Select, InputLabel } from "@mui/material";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { options } from "../components/options";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";
import "./Schedule.css";

const theme = createTheme({
    typography: {
        fontFamily: [
            'Bai Jamjuree',
            'sans-serif',
        ].join(','),
    },
});

const Schedule = () => {

    const userId = localStorage.getItem("userId")

    const token = localStorage.getItem("token")

    const [isLoading, setIsLoading] = useState(false)

    const [schedueErrors, setScheduleErrors] = useState("")

    const [isErrorBoxOpen, SetErroxBoxOpen] = useState(false)

    const [success, setSuccess] = useState(true)

    const [successMessage, setSuccessMessage] = useState("")

    const closeErrorDialog = () => {
        SetErroxBoxOpen(false)
    };

    const [selectedOption, setSelectedOption] = useState(null);

    const handleOptionChange = (event, newValue) => {
        setSelectedOption(newValue);
    };

    const [selectedDate, setSelectedDate] = useState(null);

    const handleDateChange = (newValue) => {
        setSelectedDate(newValue)
    }

    const [selectedValue, setSelectedValue] = useState("");
   
    const handleValueChange = (event) => {
        setSelectedValue(event.target.value)
    }

    const [title, setTitle] = useState("")

    const handleTitleChange = (event) => {
        setTitle(event.target.value)
    }


    const postSchedule = async () => {
        setIsLoading(true)
        let response;
        try {
            response = await fetch("http://localhost:8080/api/activities/new", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    author: userId,
                    location: selectedOption.id,
                    date: selectedDate,
                    title: title,
                    type: selectedValue
                }),
            })
            const responseData = await response.json()
            if (response.ok) {
                setIsLoading(false)
                setScheduleErrors(null)
                setSuccess(true)
                setSuccessMessage(responseData.message)
                SetErroxBoxOpen(true)
                setScheduleErrors(null)
            } else {
                throw new Error(responseData.message)
            }
        }
        catch(error){
            setIsLoading(false)
            setSuccessMessage(null)
            setSuccess(false)
            SetErroxBoxOpen(true)
            setScheduleErrors(error.message)
        }
    }

    const handleSubmit = e => {
        e.preventDefault()
        postSchedule()
        setSelectedOption("")
        setSelectedDate("")
        setSelectedValue("")
        setTitle("")
    }

    return (
        <ThemeProvider theme={theme}>
            <DialogBox
                open={isErrorBoxOpen}
                onClick={closeErrorDialog}
                header={success ? "Way to go there!" : "Something went wrong!"}
                content={success ? successMessage : schedueErrors}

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
            <div className="form-box">
                <form className="schedule_box">
                    <div className="autocomplete_box">
                        <Autocomplete
                            disablePortal
                            id="combo-box-demo"
                            options={options}
                            value={selectedOption}
                            onChange={handleOptionChange}
                            renderInput={(params) => <TextField required {...params} label="Location" />}
                        />
                    </div>
                    <div className="schedule_title_box">
                        <TextField value={title} onChange={handleTitleChange} required label="Title" />
                    </div>
                    <div className="select_field">
                        <FormControl required sx={{ minWidth: 120 }}>
                            <InputLabel id="demo-simple-select-label">Type</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select-"
                                value={selectedValue}
                                onChange={handleValueChange}
                                label="Type"
                            >
                                <MenuItem key={"one"} value={"Pick Up Game"}>Pick Up Game</MenuItem>
                                <MenuItem key={"two"} value={"Training"}>Training</MenuItem>
                                <MenuItem key={"three"} value={"Private"}>Private</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                    <div className="date_field">
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DateTimePicker value={selectedDate} onChange={handleDateChange} sx={{ width: 270 }} required disablePast 
                            />
                        </LocalizationProvider>
                    </div>
                    <div className="schedule_button">
                        <button onClick={handleSubmit} className="button_schedule">SUBMIT</button>
                    </div>
                </form>
            </div>
        </ThemeProvider>
    )
}
export default Schedule