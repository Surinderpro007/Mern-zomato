const foodModel = require("../models/food.model")
const stroageService = require("../services/storage.service")
const { v4: uuid } = require("uuid")


async function createFood(req,res) {
    // console.log(req.foodPartner)
    // res.send("Food item created")
    // console.log(req.body)
    // console.log(req.file)

    const fileUploadResult = await stroageService.uploadFile(req.file.buffer,uuid())
    // console.log(fileUploadResult)
   const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id

    })
    res.status(201).json({
        message:"Food Item Created Successfully",
        food: foodItem
    })

}

async function getFoodItems(req,res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems
    })
}
module.exports = {
    createFood,
    getFoodItems   
}