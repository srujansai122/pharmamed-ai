import mongoose from "mongoose";

export interface IDeliveryAssignment {
    _id?:mongoose.Types.ObjectId;
    order:mongoose.Types.ObjectId;
    broadCastedTo:mongoose.Types.ObjectId[];
    assignedTo:mongoose.Types.ObjectId | null;
    status:'broadcasted' | 'assigned' | 'delivered';
    acceptedAt: Date,
    createdAt: Date,
    updatedAt: Date,
}


const deliveryAssignmentSchema = new mongoose.Schema<IDeliveryAssignment>({
    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: true
    },
    broadCastedTo: [{
        type: mongoose.Schema.Types.ObjectId,   
        ref: 'User'
    }],
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
},
    status: {
        type: String,
        enum: ['broadcasted', 'assigned', 'delivered'],
        default: 'broadcasted'
    },
    acceptedAt: {
        type: Date,
        default: null
    },
}, {
    timestamps: true
});

const  DeliveryAssignment = mongoose.models.DeliveryAssignment || mongoose.model<IDeliveryAssignment>('DeliveryAssignment', deliveryAssignmentSchema);

export default DeliveryAssignment;