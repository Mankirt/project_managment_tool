import mongoose, {Schema} from "mongoose";

const userSchema = new Schema(
    {
        avatar: 
        {   type:
            {url: String, localPath: String}, 
            default: {url: "https://placehold.co/200x200", localPath: ""} },
        username: {
            required: true,
            type: String,
            index: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        email: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
            required: true
        },
        fullName:{
            type: String,
            trim: true
        },
        password:{
            type: String,
            required : [true, "Password is required"]
        },
        isEmailVerified:{
            type: Boolean,
            default: false
        },
        refreshToken: {
            type: String
        },
        forgotPasswordToken : {
            type: String
        },
        forgotPasswordExpiry : {
            type: Date
        },
        emailVerificationToken : {
            type: String
        },
        emailVerificationExpiry : {
            type: Date
        }
    },
    {
        timestamps: true
    }
)

export const User = mongoose.model("User", userSchema)