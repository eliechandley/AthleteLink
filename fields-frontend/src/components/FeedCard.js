import React, { useCallback, useEffect, useState } from "react";
import Avatar from '@mui/material/Avatar';
import PlaceIcon from '@mui/icons-material/Place';
import { Icon, IconButton } from "@mui/material";
import PeopleIcon from '@mui/icons-material/People';
import PanToolIcon from '@mui/icons-material/PanTool';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Badge } from "@material-ui/core";
import "./FeedCard.css";
import { Link } from "react-router-dom";
import FullDialog from "../components/FullDialogBox";
import HashLoader from "react-spinners/HashLoader";
import Backdrop from '@mui/material/Backdrop';
import DialogBox from "../components/DialogBox";
import CommentIcon from '@mui/icons-material/Comment';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';



const FeedCard = (props) => {

    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")
    const { firstName, onDelete, src, currentUser, commentTracker, onLive, participants, author, lastName, id, location, city, type, date, hour, like, zip, state } = props
    const [open, setOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isErrorBoxOpen, setIsErrorBoxOpen] = useState(false)
    const [deleteErrors, setDeleteErrors] = useState("")
    const [likes, setLikes] = useState([])
    const [comments, setComments] = useState([])
    const [likeModal, setLikeModal] = useState(false)
    const [comment, setComment] = useState("")
    const [profileImage, setProfileImage] = useState("")

    const handleCommentChange = (e) => {
        setComment(e.target.value)
    }

    const [commentModal, setCommentModal] = useState(false)

    const handleCommentModalClose = () => {
        setCommentModal(open)
    }

    const handleLikeModalOpen = () => {
        setLikeModal(true)
    }

    const handleLikeModalClose = () => {
        setLikeModal(false)
    }

    const closeErrorDialog = () => {
        setIsErrorBoxOpen(false)
    }

    const handleClose = () => {
        setOpen(false)
    }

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

    const participate = async () => {
        let response;
        try {
            response = await fetch(`http://localhost:8080/api/activities/like/${id}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: userId
                })
            })
            const responseData = await response.json()
            if (response.ok) {
                setLikes(responseData.likes)
                // onLive(responseData.likes)
            } else {
                throw new Error(responseData.message)
            }
        }
        catch (error) {
            console.log(error.message)
        }

    }


    const unparticipate = async () => {
        let response;
        try {
            response = await fetch(`http://localhost:8080/api/activities/unlike/${id}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: userId
                })
            })
            const responseData = await response.json()
            if (response.ok) {
                setLikes(responseData.likes)
            } else {
                throw new Error(responseData.message)
            }
        }
        catch (error) {
            console.log(error.message)
        }
    }

    const addComment = async (event) => {
        if (event.key === "Enter" && event.target.value) {
            event.preventDefault()
            let response;
            try {
                response = await fetch(`http://localhost:8080/api/activities/comment/${id}`, {
                    method: "PATCH",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Accept": "application/json",
                        "Content-Type": "application/json"

                    },
                    body: JSON.stringify({
                        comment: comment,
                        userId: userId
                    })
                })
                const responseData = await response.json()
                if (response.ok) {
                    setComments(responseData.comments)
                    setComment("")
                } else {

                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                console.log(error.message)
            }
        }
    }

    const uncomment = async(event) =>{
        let response;
        try{
            response = await fetch(`http://localhost:8080/api/activities/uncomment/${id}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    commentId: commentTracker
                })
            })
            const responseData = await response.json()
            if(response.ok){
                setComments(responseData.comments)
            }else{
                throw new Error(responseData.message)
            }
        }
        catch(error){
            console.log(error.message)
        }
    }

    const handleDelete = async (event) => {
        setIsLoading(true)
        setOpen(false)
        event.preventDefault()
        let response;
        try {
            response = await fetch(`http://localhost:8080/api/activities/edit/${id}`, {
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
                onDelete(id)
            } else {
                throw new Error(responseData.message)
            }
        }
        catch (error) {
            setIsLoading(false)
            console.log(error.message)
            setIsErrorBoxOpen(true)
            setDeleteErrors(error.message)
        }
    }

    useEffect(() => {
        const fetchLikes = (async () => {
            let response;
            try {
                response = await fetch(`http://localhost:8080/api/activities/select/${id}`, {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    }
                })
                const responseData = await response.json()
                if (response.ok) {
                    setLikes(responseData.likes)
                    setComments(responseData.comments)
                    // onLive(responseData.likes)
                } else {
                    throw new Error(responseData.message)
                }
            }
            catch (error) {
                console.log(error.message)
            }
        })
        fetchLikes();
    }, [token, id, addComment])


    return (
        <>
            <FullDialog
                open={open}
                onClose={handleClose}
                title="Warning!"
                content="Are you sure you want to continue?"
                onClick={handleDelete}
                onCancel={handleClose}
                firstButtonTitle="No"
                secondButtonTitle="Yes"
            />
            <DialogBox
                open={isErrorBoxOpen}
                onClick={closeErrorDialog}
                header={"Something went wrong!"}
                content={deleteErrors}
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
            <div className="feed_outer">
                <div className="feed_container">
                    <div className="feed_header">
                        <Avatar sx={{ width: 55, height: 55 }} src={src} />
                        <p>{firstName} {lastName}</p>
                        {currentUser === author &&
                            <div className="feed_edit">
                                <Link to={`/user/feed/${id}`}>
                                    <IconButton className="feed_edit_icon">
                                        <EditIcon sx={{ color: "white" }} fontSize="medium" />
                                    </IconButton>
                                </Link>
                                <div>
                                    <IconButton onClick={() => setOpen(true)}>
                                        <DeleteIcon sx={{ color: "white" }} fontSize="medium" />
                                    </IconButton>
                                </div>
                            </div>
                        }
                    </div>
                    <div className="middle_section">
                        <div className="feed_content">
                            <h3>{type}</h3>
                            <h5>{location}</h5>
                            <h5>{date}</h5>
                            <h5>{hour}</h5>
                        </div>
                    </div>
                    <div className="feed_footer">
                        <div className="location_feed">
                            <IconButton>
                                <a href={`https://www.google.com/maps/place/${location},${city},${state},${zip}`}><PlaceIcon sx={{ color: "black" }} fontSize="large" /></a>
                            </IconButton>

                        </div>
                        <div className="comment_feed">
                            <IconButton onClick={() => setCommentModal(true)}>
                                <Badge badgeContent={comments.length} color="secondary">
                                    <CommentIcon fontSize="large" />
                                </Badge>
                            </IconButton>
                            <Modal open={commentModal} onClose={handleCommentModalClose} className="participant_modal">
                                <div className="comment_list_container">
                                    <div className="comment_box_header">
                                        <TextField onKeyDown={addComment} variant="standard" value={comment} onChange={handleCommentChange} type="text" fullWidth placeholder="Write something..."
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Avatar sx={{ width: 27, height: 27 }} src={`http://localhost:8080/${profileImage}`} />
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    </div>
                                    <div className="participant_box_content">
                                        {comments?.map(comment => {
                                            return (
                                                <>
                                                    <div key={comment._id} className="comment_box">
                                                        <div className="participant_image">
                                                            <Avatar src={`http://localhost:8080/${comment.postedBy?.photo}`} />
                                                        </div>
                                                        <div className="comment_content">
                                                            <div className="comment_content_header">
                                                                <p>{comment.postedBy?.firstName} {comment.postedBy?.lastName}</p>
                                                                <p>{new Date(comment.createdOn).toDateString()}</p>
                                                            </div>
                                                            <div className="comment_content_body">
                                                                <div>
                                                                    <p>{comment.text}</p>
                                                                </div>
                                                                {userId === comment.postedBy._id &&
                                                                <div>
                                                                    <IconButton onClick={uncomment}>
                                                                        <DeleteIcon fontSize="small"/>
                                                                    </IconButton>
                                                                </div>
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <hr></hr>
                                                </>
                                            )
                                        })}
                                    </div>
                                </div>
                            </Modal>
                        </div>

                        <div className="people_feed">
                            <IconButton disabled={likes.length === 0} onClick={handleLikeModalOpen}>
                                <Badge overlap="rectangular" badgeContent={likes.length} color="secondary">
                                    <PeopleIcon fontSize="large" />
                                </Badge>
                            </IconButton>
                            <Modal open={likeModal} onClose={handleLikeModalClose} className="participant_modal">
                                <div className="participants_list_container">
                                    <div className="participant_box_header">
                                        {likes.length} Participants
                                    </div>
                                    <div className="participant_box_content">
                                        {likes?.map(like => {
                                            return (
                                                <>
                                                    <div key={like._id} className="participant_box">
                                                        <div className="participant_image">
                                                            <Avatar src={`http://localhost:8080/${like.photo}`} />
                                                        </div>
                                                        <div className="participant_name">
                                                            <p>{like.firstName} {like.lastName}</p>
                                                        </div>
                                                    </div>
                                                    <hr></hr>
                                                </>
                                            )
                                        })}
                                    </div>
                                </div>
                            </Modal>
                        </div>
                        <div className="hand_feed">
                            <IconButton onClick={likes.includes(userId) ? unparticipate : participate}>
                                <PanToolIcon color={likes.includes(userId) ? "primary" : "black"} fontSize="large" />
                            </IconButton>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FeedCard