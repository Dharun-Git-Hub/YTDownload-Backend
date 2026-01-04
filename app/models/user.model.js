import mongoose from "mongoose";
import mongoosePaginate from 'mongoose-paginate-v2'

const UserSchema = new mongoose.Schema(
    {
        firstName: { type: String, required: true, trim: true },
        lastName: { type: String, default: "", trim: true },
        email: { type: String, trim: true, index: true },
        dob: Date,
        status: { type: String, enum: ["Active", "Inactive"] },
    },
    { timeseries: true, timestamps: true }
);

UserSchema.plugin(mongoosePaginate)

export default mongoose.model('User',UserSchema)