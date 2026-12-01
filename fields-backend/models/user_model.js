import mongoose, { now } from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        minLength: 1
    },
    lastName: {
        type: String,
        minLength: 1
    },
    email: {
        type: String,
        minLength: 10,
        required: true,
        lowercase: true,
        unique: "Email already exist"
    },
    description: {
        type: String,
        minLength: 2
    },
    photo: {
        type: String
    },
    password:{
        type: String,
        required: true
    },
    createdOn: {
        immutable: true,
        type: Date,
        default: () => new Date()
    },
    activity:[{
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Activities"
    }]
});

export default mongoose.model("User", userSchema);
