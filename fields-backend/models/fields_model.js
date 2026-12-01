import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema({
    name: String,
    street: String,
    city: String,
    state: String,
    zip: Number,
    activity:[{
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Activities"
    }]
})

export default mongoose.model("Field", fieldSchema)