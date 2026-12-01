import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./FeedEdit.css";
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { FormControl, MenuItem, Select, InputLabel } from "@mui/material";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { options } from "../components/options";
import { Button } from "@mui/material";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";
import FullDialog from "../components/FullDialogBox";

const theme = createTheme({
    typography: {
        fontFamily: [
            'Bai Jamjuree',
            'sans-serif',
        ].join(','),
    },
});

const FeedEdit = () => {
    const navigate = useNavigate()
    const token = localStorage.getItem("token")
    const { id } = useParams()

    const [open, setOpen] = useState(false)
    const handleClose = () => {
        setOpen(false)
    }

    const [isLoading, setIsLoading] = useState(false)

    const [scheduleErrors, setScheduleErrors] = useState("")

    const [isErrorBoxOpen, setErroxBoxOpen] = useState(false)

    const [success, setSuccess] = useState(true)

    const [successMessage, setSuccessMessage] = useState("")

    const closeErrorDialog = () => {
        setErroxBoxOpen(false)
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

    console.log(selectedOption)

    const handleSubmit = async (event) => {
        setIsLoading(true)
        event.preventDefault()
        handleClose()
        let response;
        try {
            response = await fetch(`http://localhost:8080/api/activities/edit/${id}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    location: selectedOption,
                    type: selectedValue,
                    title: title,
                    date: selectedDate
                })
            })
            const responseData = await response.json()
            if (response.ok) {
                setErroxBoxOpen(true)
                setIsLoading(false)
                setSuccess(true)
                setSuccessMessage(responseData.message)
            } else {
                throw new Error(responseData.message)
            }
        }
        catch (error) {
            console.log(error.message)
            setIsLoading(false)
            setErroxBoxOpen(true)
            setSuccess(false)
            setScheduleErrors(error.message)
        }
    };

    useEffect(() => {
        const fetchFeed = async () => {
            setIsLoading(true)
            try {
                let response;
                response = await fetch(`http://localhost:8080/api/activities/select/${id}`, {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    }
                })
                const responseData = await response.json()
                console.log(responseData)
                if (response.ok) {
                    setSelectedValue(responseData.type)
                    setTitle(responseData.title)
                    setIsLoading(false)
                } else {
                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                console.log(error.message)
                setErroxBoxOpen(true)
                setScheduleErrors(error.message)
                setSuccess(false)
                setIsLoading(false)
            }
        }
        fetchFeed();
    }, [])


    return (
        <React.Fragment>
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
                    content={success ? successMessage : scheduleErrors}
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
                    <div className="form-box">
                        <form className="schedule_box">
                            <div className="autocomplete_box">
                                <Autocomplete
                                    disablePortal
                                    id="combo-box-demo"
                                    options={options}
                                    value={selectedOption}
                                    onChange={handleOptionChange}
                                    renderInput={(params) => <TextField {...params} label="Location" />}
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
                            <div className="edit_schedule_button">
                                <Button onClick={() => navigate(-1)} size="large" color="error" variant="outlined">Cancel</Button>
                                <Button onClick={() => setOpen(true)} size="large" color="success" variant="outlined">Submit</Button>
                            </div>
                        </form>
                    </div>
                }
            </ThemeProvider>
        </React.Fragment>
    )
}
export default FeedEdit
