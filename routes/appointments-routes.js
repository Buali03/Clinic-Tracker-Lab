const Appointments = require ("../models/Appointments")
const Doctor = require("../models/Doctor")
const router = require("express").Router()

router.get("/",async (req,res)=>{
    try{
        const allAppointments = await Appointments.find()
        res.render("appointments/allappointments.ejs", {allAppointments})
    } catch(error){
        console.log(error)
    }
})

router.get("/new", async (req,res)=>{
    const allDoctors = await Doctor.find()
    res.render("appointments/new.ejs", {allDoctors})
})

router.post("/new", async (req,res)=>{
    try{
        const createdAppointments = await Appointments.create(req.body)
        res.redirect("/appointments")
    } catch(error){
        console.log(error)
    }
})

router.get("/:id/details", async (req,res)=>{
    try{
        const foundAppointment = await Appointments.findById(req.params.id).populate('doctor')
        res.render("appointments/appointments-details.ejs", {foundAppointment: foundAppointment})
        console.log(foundAppointment)
    } catch (error){
        console.log(error)
    }
})

router.get("/:id/update", async (req,res)=>{
    try{
        const foundAppointment = await Appointments.findById(req.params.id)
        res.render("appointments/edit.ejs",{foundAppointment})
    } catch(error){
        console.log(error)
    }
})


router.post("/:appointmentID/notes",async(req,res)=>{
    try{
        const foundAppointment = await Appointments.findById(req.params.appointmentID)
        foundAppointment.notes.push(req.body)
        foundAppointment.save()
        console.log(foundAppointment)
        res.redirect(`/appointments/${req.params.appointmentID}/details`)
    }
    catch(error){
        console.log(error)
    }
})

router.get("/:appointmentID/edit", async(req,res)=>{
    const foundAppointment = await Appointments.findById(req.params.appointmentID)
    const allDoctors = await Doctor.find()
    res.render("appointments/edit.ejs", {foundAppointment, allDoctors})
})

router.put("/:appointmentID",async(req,res)=>{
    const updatedAppointment = await  Appointments.findByIdAndUpdate(req.params.appointmentID, req.body)
    res.redirect("/appointments")
})

router.delete("/:id", async (req,res)=>{
    console.log(req.params)
    try{
        const deletedAppointment = await Appointments.findByIdAndDelete(req.params.id)
        res.redirect("/appointments")
    }
    catch(error){
        console.log(error)
    }
})

module.exports = router