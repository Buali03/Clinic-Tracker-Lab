const {model, Schema, mongoose} = require("mongoose")

    const doctorSchema = new Schema({
        name: {
            type: String,
        },
        specialty: {
            type: String
        },
        yearsOfExperience: {
            type: Number
        }
})

const Doctor = model("Doctor", doctorSchema)
module.exports = Doctor