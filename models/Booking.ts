import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IBooking extends Document {
    serviceId: mongoose.Schema.Types.ObjectId;
    userId: mongoose.Schema.Types.ObjectId;
    duration: number; // e.g. number of days
    startDate?: Date; // Optional: when does it start? Req says duration.
    address: {
        division: string;
        district: string;
        city: string;
        area: string;
        details: string;
    };
    totalCost: number;
    status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

const BookingSchema = new Schema<IBooking>(
    {
        serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        duration: { type: Number, required: true },
        startDate: { type: Date, default: Date.now },
        address: {
            division: { type: String, required: true },
            district: { type: String, required: true },
            city: { type: String, required: true },
            area: { type: String, required: true },
            details: { type: String, required: true },
        },
        totalCost: { type: Number, required: true },
        status: {
            type: String,
            enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
            default: 'Pending',
        },
    },
    { timestamps: true }
);

const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
