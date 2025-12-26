import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    role: 'user' | 'admin';
    contact?: string;
    nid?: string;
    image?: string;
}

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, select: false }, // Don't return password by default
        role: { type: String, enum: ['user', 'admin'], default: 'user' },
        contact: { type: String },
        nid: { type: String },
        image: { type: String },
    },
    { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
