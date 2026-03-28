import mongoose from "mongoose";

const docSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  fileType: { type: String, required: true },
  fileUrl: { type: String, required: true }
});

const formSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  dob: { type: Date, required: true },
  residentialAddress: {
    street1: String,
    street2: String
  },
  permanentAddress: {
    street1: String,
    street2: String
  },
  documents: [docSchema]
}, { timestamps: true });

export default mongoose.model("Form", formSchema);
