import mongoose ,{Schema} from "mongoose";

const userSchema = new Schema({
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    age: {
      type: Number,
    },

    phone: {
      type: String,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    address: {
      type: String,
    },

  },
    {timestamps : true})

export const User = mongoose.model("User",userSchema)