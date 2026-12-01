import express, {Router} from "express";
import User from "../models/user_model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const router = express.Router();

router.post("/signin", async (req, res) => {
    try{
        let user = await User.findOne({email: req.body.email})
        if (!user){
            return res.status(401).json({message: "User not found"})
        }
        const isValid = await bcrypt.compare(req.body.password, user.password)
        if (!isValid){
            return res.status(401).json({message: "Email and password don't match"})
        }
        const maxAge = 3 * 24 * 60
        const token = jwt.sign({_id: user._id, email: user.email}, process.env.JWT_SECRET, {expiresIn: maxAge})
        res.cookie("jwt", token, { maxAge: maxAge * 1000})
        res.status(200).json({token,
            id: user._id,
            email: user.email,
        })
    }
    catch(e){
        res.status(401).json({message: "Could not sign in"})
    }
    
});

router.get("/signout", (req, res) => {
    const cookies = req.cookies
    if (!cookies?.jwt) res.sendStatus(204)
    res.clearCookie("jwt")
    res.status(200).json({message: "Successfully signed out!"})
});
export default router