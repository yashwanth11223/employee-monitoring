import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  department: {
    type: String
  },

  salary: {
    type: Number
  },

  // This connects employee to the logged-in user
  userId: {
    type: String,
    required: true
  }

}, { timestamps: true });

export default mongoose.models.Employee ||
mongoose.model("Employee", EmployeeSchema);