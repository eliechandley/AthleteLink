import express, {Router} from "express";
import Field from "../models/fields_model.js";

const router = express.Router();

router.get("/", async (req, res) => {
    let query = {}
    const page = req.query ? parseInt(req.query.page) : 1
    const ITEMS_PER_PAGE = 20
    const skip = (page -1) * ITEMS_PER_PAGE
    try{
        const count = await Field.count(query)
        const data = await Field.find(query)
        .limit(ITEMS_PER_PAGE)
        .skip(skip)

        const countPerPage = count / ITEMS_PER_PAGE

        let response = {
            fields: data,
            page: page,
            count: count,
            pageCount: ITEMS_PER_PAGE,
            pageTotal: countPerPage
        }
        res.status(200).send(response)
    }
    catch(err){
        console.log(err)
        res.json({message: "An unexpected error has occurred."})
    }      
});

router.get("/all", async (req, res) => {
    let fields
    try{
        fields = await Field.find({}, "name")
        res.status(200).send(fields)
        // res.status(200).json({fields: fields.map(field => field.toObject({getters: true}))})
    }
    catch(error){
        res.status(500).json({message: "An unexpextected error has occured. Please try again later."})
    }
})

router.get("/field/:fieldId", (req, res) => {
    const fieldId = req.params.fieldId
    Field.findOne({_id: fieldId}, (err, data) =>{
        if (err) {
            res.status(500).json({message: "An unexpected error has occurred."})
        }
        res.status(200).send(data)
    })
});


export default router