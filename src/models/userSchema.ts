import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({

    firstName: {
        type: mongoose.Schema.Types.String,
        required: true
    },

    lastName: {
        type: mongoose.Schema.Types.String,
        required: true
    },

    email: {
        type: mongoose.Schema.Types.String,
        required: true,
        unique: true
    },

    password: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    }

});


export const User = mongoose.model("User", userSchema);
