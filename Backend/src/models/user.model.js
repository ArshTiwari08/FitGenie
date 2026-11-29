import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
    {
    fullname: {
        type: String,
        required: [true, "Full name is required"],
        trim: true,
        minlength: [3, "Name must contain at least 3 characters"],
        maxlength: 50,
    },

    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        trim: true,
        lowercase: true,
        minlength: 3,
        maxlength: 20,
        match: [/^[a-z0-9_]+$/,"Username can contain only letters, numbers and underscores",],
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/,"Please enter a valid email",],
    },

    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must contain at least 8 characters"],
        select: false,
    },

    profileImage: {
        type: String,
        default: "",
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },

    isVerified: {
        type: Boolean,
        default: false,
    },

    isActive: {
        type: Boolean,
        default: true,
    },
    },
    {
    timestamps: true,
    }
);


// Hash password before saving
userSchema.pre("save", async function(){
    if(!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}

const User = mongoose.model("User", userSchema);

export default User;