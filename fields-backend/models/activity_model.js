import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
    location: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Field"
    },
    author: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "User",
    },
    date: {
        type: Date
    },
    type: {
        type: String
    },
    comments:[{
        text: String,
        postedBy: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: "User"
        },
        createdOn: {
            type: Date,
            immutable: true,
            default: () => new Date()
        }
    }],
    title: {
        type: String,
    },
    likes: [{
        type: mongoose.SchemaTypes.ObjectId,
        ref: "User",
    }],
    createdOn: {
        type: Date,
        immutable: true,
        default: () => new Date()
    },
    updatedOn: {
        type: Date,
        default: () => new Date()
    }

});


export default mongoose.model("Activities", activitySchema);