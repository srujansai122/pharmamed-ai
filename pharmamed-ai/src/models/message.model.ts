import mongoose from "mongoose";

export interface IMessage {
  _id?: mongoose.Types.ObjectId;
  roomId: mongoose.Types.ObjectId;
  text: string;
  time:string
  senderId: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const messageSchema = new mongoose.Schema<IMessage>(
  {
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true
    },
    text: {
      type: String,
      required: true,
      trim: true
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    time:String
  },
  { timestamps: true }
);

const Message =
  mongoose.models.Message ||
  mongoose.model<IMessage>("Message", messageSchema);

export default Message;
