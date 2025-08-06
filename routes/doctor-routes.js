const Doctor = require ("../models/Doctor")
const router = require("express").Router()

router.get("/",async (req,res)=>{
    try{
        const allDoctors = await Doctor.find()
        res.render("doctor/alldoctors.ejs", {allDoctors})
    } catch(error){
        console.log(error)
    }
})

router.get("/new", async (req,res)=>{
    res.render("doctor/new.ejs")
})

router.post("/new", async (req,res)=>{
    try{
        const createdDoctor = await Doctor.create(req.body)
        res.redirect("/doctor")
    } catch(error){
        console.log(error)
    }
})

router.get("/:id", async (req,res)=>{
    try{
        const foundDoctor = await Doctor.findById(req.params.id)
        res.render("doctor/doctor-details.ejs", {foundDoctor})
    } catch (error){
        console.log(error)
    }
})
module.exports = router