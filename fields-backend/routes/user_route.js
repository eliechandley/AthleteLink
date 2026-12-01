import express, { Router } from "express";
import User from "../models/user_model.js";
import bcrypt from "bcrypt";
import { isSignedIn } from "../middlewear/is_signed_in.js";
import { isAuthorized } from "../middlewear/is_authorized.js";
import multer from "multer";
import fs from "fs";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/photo")
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, `${file.fieldname}-${uniqueSuffix}.${file.originalname}`)
    }
})

const upload = multer({ storage: storage })

const router = express.Router();

// Api Path // Fetch All Users
router.get("/", async (req, res) => {
    try{
        let users;
        users = await User.find()
        res.status(200).json(users)
    }
    catch(error){
        console.log(error)
        res.status(500).json({message: "Users could not be fetched"})
    }
});

// Api Path // Create new user
router.post("/new", async (req, res) => {
    const { firstName, lastName, email, password } = req.body

    let user
    try {
        user = await User.findOne({ email: email })
    } catch (error) {
        return res.status(400).json({ message: "Sign up failed, please try again later." })
    }
    if (user) {
        return res.status(400).json({ message: "Email already in use!" })
    }
    try {
        const salt = bcrypt.genSaltSync(10)
        const hash = bcrypt.hashSync(password, salt)
        const userObj = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: hash
        }
        const data = await User.create(userObj)
        res.status(200).json({ message: "You've successfully signed up!" })
    } catch (e) {
        console.log(e)
        res.status(400).json({ message: "Error signing up!" })
    }
});

// Fetch single user
router
    .route("/select/:userId")
    .get( async (req, res) => {
        const userId = req.params.userId
        let user;
        try{
            user = await User.findOne({_id: userId})
            if(!user) return res.status(400).json({message: "User does not exist!"})
            res.status(200).send(user)
        }
        catch(error){
            console.log(error)
            res.status(500).json({message: "User could not be fetched!"})
        }
    });
 
// Editing single user/ Deleting user    

router
    .route("/edit/:userId")
    .patch(isSignedIn, isAuthorized, upload.single("photo"), async (req, res) => {
        const userId = req.params.userId
        const { firstName, lastName, email, description, password } = req.body

        if (password) {
            const saltRounds = bcrypt.genSaltSync(10)
            const hashedPassword = bcrypt.hashSync(password, saltRounds)
            let user;
            try {
                user = await User.findByIdAndUpdate(userId, { firstName: firstName, lastName: lastName, email: email, description: description, password: hashedPassword }, { new: true })
                if(req.file) user.photo = req.file.path
                await user.save()
                res.status(200).json({ message: "User info has been successfully updated!" })
            }
            catch (error) {
                res.status(400).json({ message: "User could not be updated. Try again later." })
            }
        } else {
            let user;
            try {
                user = await User.findByIdAndUpdate(userId, { firstName: firstName, lastName: lastName, email: email, description: description}, { new: true })
                if(req.file) user.photo = req.file.path
                await user.save()
                res.status(200).json({ message: "User info has been successfully updated!" })
            }
            catch (error) {
                res.status(400).json({ message: "User could not be updated. Try again later." })
            }
        }

    })
    .delete(isSignedIn, isAuthorized, async (req, res) => {
        const userId = req.params.userId
        let user;
        try {
            await User.findByIdAndDelete(userId)
            res.status(200).json({ message: "User deleted successfully!" })
        }
        catch (error) {
            res.status(400).json({ message: "Error, user could not be deleted. Try again later!" })
        }

    });

export default router