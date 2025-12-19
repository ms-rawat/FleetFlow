import mongoose from "mongoose";

const UserTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },   // e.g. "Admin"
  value: { type: String, required: true },  // e.g. "admin"
});

const UserType = mongoose.model("UserType", UserTypeSchema);
export default UserType;
