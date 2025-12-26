import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IService extends Document {
    title: string;
    description: string;
    image: string;
    price: number; // Daily or Hourly rate? Let's assume daily for simplicity or handle unit
    slug: string;
}

const ServiceSchema = new Schema<IService>(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        slug: { type: String, unique: true },
    },
    { timestamps: true }
);

const Service: Model<IService> = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

export default Service;
