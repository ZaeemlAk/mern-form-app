import Form from "../models/Form.js";

export const submitForm = async (req, res) => {
  try {
    const data = req.body;

    const age = new Date().getFullYear() - new Date(data.dob).getFullYear();
    if (age < 18) {
      return res.status(400).json({ message: "Age must be 18+" });
    }

    const documents = req.files.map(file => ({
      fileName: file.originalname,
      fileType: file.mimetype,
      fileUrl: file.path
    }));

    if (documents.length < 2) {
      return res.status(400).json({ message: "Minimum 2 documents required" });
    }

    const form = new Form({
      ...data,
      permanentAddress: data.sameAddress === "true"
        ? data.residentialAddress
        : data.permanentAddress,
      documents
    });

    await form.save();

    res.status(201).json({ message: "Form Submitted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};