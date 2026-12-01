import express, { Router } from "express";
import Activities from "../models/activity_model.js";
import { isSignedIn } from "../middlewear/is_signed_in.js";
import User from "../models/user_model.js";
import Field from "../models/fields_model.js";
import { isAuthorized } from "../middlewear/is_authorized.js";
import mongoose from "mongoose";

const router = express.Router();
// Fetch All Activities
router.get("/", isSignedIn, async (req, res) =>{
    try{
        const posts = await Activities.find().populate("author").populate("location").populate({path: "comments", options: {sort: {createdOn: -1}}}).populate("comments.postedBy").populate("likes").sort({createdOn: -1, date: -1})
        if(!posts) return res.status(400).json({message: "No posts available!"}) 
        return res.status(200).send(posts)
    }
    catch(error){
        res.status(400).json({message: "An unexpected error occured, try again later"})
    }
});

// Create Activity
router.post("/new", async (req, res) => {
    const activityInfo = req.body
    const {date, type, author, title, location} = activityInfo
    let activity;
    try{
        if(!date || !type || !author || !title){
            return res.status(400).json({message: "No fields should be left blank!"})
        }
        activity = await (await Activities.create(activityInfo)).populate("author")

        const activityId = activity._id

        const stringId = activityId.toString()


        const findActivity = await User.findByIdAndUpdate(author, {$push: {activity: stringId}}, {new: true} )

        await findActivity.save()
        
        const findLocation = await Field.findByIdAndUpdate(location, {$push: {activity: stringId}}, {new: true} )

        await findLocation.save()

        return res.status(200).json({message: "You've successfully created an activity."})
    }
    catch(error){
        console.log(error)
        res.status(500).json({message: "An unexpected error occured, please try again later."})
    }
 
});

router
    .route("/select/:activityId")
    .get(isSignedIn, async (req, res) => {
        const activityId = req.params.activityId
        try{
            let activity;
            activity = await Activities.findOne({_id: activityId}).populate('location').populate('author').populate("likes").populate({path: "comments", options: {sort: {createdOn: -1}}}).populate("comments.postedBy")
            if(!activity) return res.status(400).json({message: "Feed does not exist!"})
            return res.status(200).json(activity)
        }
        catch(error){
            console.log(error)
            res.status(500).json({message: "An unexpected error has occurred. Please try again later."})
        } 
    });

router
    .route("/like/:activityId")
    .patch(isSignedIn, async (req, res) =>{
        const activityId = req.params.activityId
        const {userId} = req.body
        let activity;
        try{
            activity = await Activities.findByIdAndUpdate(activityId, {$push: {likes: userId}}, {new: true}).populate("location").populate("author").populate("likes")
            console.log(activity.likes.length)
            if(!activity) return res.status(400).json({message: "Feed does not exist!"})
            await activity.save()
            res.status(200).json(activity)
        }
        catch(error){
            console.log(error)
            res.status(500).json({message: "Feed could not be liked!"})
        }
    });

router
    .route("/unlike/:activityId")
    .patch(isSignedIn, async (req, res) =>{
        const activityId = req.params.activityId
        const {userId} = req.body
        let activity;
        try{
            activity = await Activities.findByIdAndUpdate(activityId, {$pull: {likes: userId}}, {new: true}).populate("location").populate("author").populate("likes")
            if(!activity) return res.status(400).json({message: "Feed does not exist!"})
            await activity.save()
            res.status(200).json(activity)
        }   
        catch(error){
            console.log(error)
            res.status(500).json({message: "Feed could not be unliked!"})
        }     
    });
    
router
    .route("/comment/:activityId")
    .patch(isSignedIn, async (req, res) =>{
        const activityId = req.params.activityId
        let comment = {}
        comment.text = req.body.comment
        comment.postedBy = mongoose.Types.ObjectId(req.body.userId);
        
        // let comment = req.body.comment
        // comment.postedBy = req.body.userId

        let activity;
        try{    
            activity = await Activities.findByIdAndUpdate(activityId , {$push: { comments: comment}}, {new: true}).populate({path: "comments", populate: {path: "postedBy"}}).populate({path: "comments", options: {sort: {createdOn: -1}}}).populate("author")
            if(!activity) return res.status(400).json({message: "Feed does not exist!"})
            // const comments = activity.comments
            // comments.text.push(comment)
            // comments.postedBy.push(userId)
            await activity.save()
            // let populateActivity = await Activities.findOne({_id: activityId}).populate("comments").populate("author").populate("comments.postedBy")
            res.status(200).json(activity)
        } 
        catch(error){
            console.log(error)
            res.status(500).json({message: "Error, could not post comment."})
        }
    })

router
    .route("/uncomment/:activityId")
    .patch(isSignedIn, async (req, res) =>{
        const activityId = req.params.activityId
        const {commentId} = req.body
        let activity;
        try{    
            activity = await Activities.findByIdAndUpdate(activityId , {$pull: { _id: commentId}}, {new: true}).populate("comments").populate("author")
            if(!activity) return res.status(400).json({message: "Feed does not exist!"})
            activity.save()
            res.status(200).json(activity)
        } 
        catch(error){
            console.log(error)
            res.status(500).json({message: "Feed could not be unliked!"})
        }
    })


router
    .route("/edit/:activityId")
    .patch(isSignedIn, async (req, res) =>{
        const activityId = req.params.activityId
        const {location, type, date, title} = req.body
        let activity;
        try{
            activity = await Activities.findByIdAndUpdate(activityId)
            if(!activity) return res.status(400).json({message: "Feed does not exist!"})

            if(location) activity.location = location.id
            if(type) activity.type = type
            if(date) activity.date = date
            if(title) activity.title = title

            await activity.save()

            res.status(200).json({message: "Feed has been successfully updated!"})
        }
        catch(error){
            console.log(error)
            res.status(500).json({message: "An unexpected error has occurred. Please try again later."})
        }
    })

    .delete(isSignedIn, async (req, res) => {
        const activityId = req.params.activityId
        let response;
        try{
            response = await Activities.deleteOne({_id: activityId})
            if(!response) return res.status(400).json({message: "Feed does not exist!"})
            res.status(200).json({message: "Feed deleted successfully!"})
        }
        catch(error){
            console.log(error)
            res.status(500).json({message: "An unexpected error has occurred. Feed could not be deleted!"})
        }
    });

export default router
