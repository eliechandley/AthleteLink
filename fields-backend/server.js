import express, { application } from "express";
import cors from "cors"
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import fieldRoute from "./routes/field_route.js";
import userRoute from "./routes/user_route.js";
import activityRoute from "./routes/activity_route.js";
import authRoute from "./routes/auth_route.js"
import * as dotenv from "dotenv";
import {isAuthorized} from "./middlewear/is_authorized.js"
import {isSignedIn} from "./middlewear/is_signed_in.js"
import multer from "multer";
import path from "path"

//Env Config
dotenv.config();
const port = process.env.PORT || 8080

// App Config
const app = express();

// Middlewear
app.use(cors());
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Origin, X-Resquested-Width, Content-Type, Accept, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
    next();
})

app.use("/uploads/photo", express.static(path.join("uploads", "photo")))
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true}));
app.use(cookieParser());

//Api Endpoints
app.get("/", (req, res) => {
    res.json({greetings: "Backend Testing"})
});
app.use("/auth", authRoute)
app.use("/api/soccer/fields", fieldRoute);
app.use("/api/users", userRoute)
app.use("/api/activities", activityRoute)


// DB Config
// mongoose.set("strictQuery", true);
mongoose.connect(process.env.CONNECTION_URL)//, {
    // useNewURLParser: true,
    // useUnifiedTopology: true
//});

// Listener
app.listen(port, () => console.log(`Server running on port: ${port} \nCurrent Time: ${new Date()}`));