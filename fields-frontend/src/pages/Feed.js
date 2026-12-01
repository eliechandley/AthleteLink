import React, { useState, useEffect } from "react";
import FeedCard from "../components/FeedCard";
import "./Feed.css";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import FullDialog from "../components/FullDialogBox";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const theme = createTheme({
    typography: {
        fontFamily: [
            'Bai Jamjuree',
            'sans-serif',
        ].join(','),
    },
});

const Feed = () => {
    const [open, setOpen] = useState(false)
    const [feeds, setFeed] = useState([])
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")
    const [isErrorBoxOpen, setIsErrorBoxOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [feedErrors, setFeedErrors] = useState("")
    const [likes, setLikes] = useState()
    


    const handleClose = () =>{
        setOpen(false)
    }

    const closeErrorDialog = () =>{
        setIsErrorBoxOpen(false)
    }


    // const handleDelete = async (event) =>{
    //     event.preventDefault()
    //     setOpen(true)
    //     let response;
    //     try{
    //         response = await fetch(`http://localhost:8080/api/activities/edit/${prop.id}`, {
    //             method: "DELETE",
    //             headers: {
    //                 "Authorization": "application/json",
    //                 "Accept": "application/json",
    //             }
    //         })
    //         const responseData = await response.json()
    //         if(response.ok){
    //             setIsLoading(false)
    //         }else{
    //             throw new Error(responseData.message)
    //         }
    //     }
    //     catch(error){
    //         setIsLoading(false)
    //         console.log(error.message)
    //     }
    // }

    useEffect(() => {
        const fetchFeeds = async () => {
            setIsLoading(true)
            let response
            try {
                response = await fetch("http://localhost:8080/api/activities", {
                    method: "GET", 
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    }
                })
                const responseData = await response.json()
                if(response.ok){
                    setFeed(responseData)
                    setIsLoading(false)
                }else{
                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                console.log(error.message)
                setIsLoading(false)
                setIsErrorBoxOpen(true)
                setFeedErrors(error.message)
            }
        }
        fetchFeeds();
    }, [])

    const deleteHandler = (deletedFeed) =>{
        setFeed((prevfeeds) => prevfeeds.filter(feed => feed._id !== deletedFeed))
    }

    const likesHandler = (totalLikes) =>{
        setLikes(totalLikes.length)
    }

    console.log(feeds)
    
    return (
        <React.Fragment>
        <ThemeProvider theme={theme}>
        {/* <FullDialog
                    open={open}
                    onClose={handleClose}
                    title="Warning!"
                    content="Are you sure you want to continue?"
                    onClick={handleDelete}
                    onCancel={handleClose}
                    firstButtonTitle="No"
                    secondButtonTitle="Yes"
                /> */}
         <DialogBox
                open={isErrorBoxOpen}
                onClick={closeErrorDialog}
                header={"Something went wrong!"}
                content={ feedErrors}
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
                <div style={{height: 300}}>

                </div>
            </Backdrop>
        }
        <div className="main_feed_container">
        {feeds.length == 0 && 
        <div className="empty_feed">
            <h1>No activities available. Would you like to create an activity?</h1>
            <Button component={Link} sx={{"&:hover": { color: "white"}}} to="/schedule" variant="contained" color="warning" size="large">Create</Button>
        </div> 
        }
        {feeds &&
            <li>
                {feeds?.map(feed =>{
                    return (
                        <FeedCard 
                            src={`http://localhost:8080/${feed.author.photo}`}
                            firstName={feed.author.firstName}
                            lastName={feed.author.lastName}
                            author={feed.author._id}
                            city={feed.location.city}
                            currentUser={userId}
                            key={feed._id}
                            id={feed._id}
                            type={feed.type}
                            state={feed.location.state}
                            zip={feed.location.zip}
                            location={feed.location.name}
                            // onLive={likesHandler}
                            // participants={likes}
                            commentTracker={feed.comments._id}
                            onDelete={deleteHandler}
                            date={new Date(feed.date).toDateString()}
                            hour={new Date(feed.date).toLocaleTimeString()}
                            />
                    )
                })}
                
            </li>
        }
        </div>
        </ThemeProvider>
        </React.Fragment>
    )
};

export default Feed