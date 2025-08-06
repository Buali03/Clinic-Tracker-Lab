const {model, Schema, mongoose} = require("mongoose")

const notesSchema = new Schema({
    content: {
        type: String,
        },
    createdAt: {
        type: Date,
        default: Date.now,
    }
})



const appointmentSchema = new Schema({
    patientName: {
        type: String
    },
    date: {
        type: Date
    },
    reason: {
        type: String
    },
    doctor: {
        type: Schema.Types.ObjectId,
        ref:"Doctor"
    },
    notes: [notesSchema]
})

const Appointments = model("Appointments", appointmentSchema)
module.exports = Appointments