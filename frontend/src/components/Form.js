import React, { useState, useEffect } from "react";
import { submitFormAPI } from "../services/api";
import { toast } from "react-toastify";
import "../styles/form.css";

const Form = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    residentialAddress: { street1: "", street2: "" },
    permanentAddress: { street1: "", street2: "" },
    sameAddress: false
  });

  const [documents, setDocuments] = useState([
    { fileName: "", fileType: "image", file: null }
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAddress = (e, type) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [type]: { ...form[type], [name]: value }
    });
  };

  useEffect(() => {
    if (form.sameAddress) {
      setForm((prev) => ({
        ...prev,
        permanentAddress: { ...prev.residentialAddress }
      }));
    }
  }, [form.residentialAddress, form.sameAddress]);

  const handleDocChange = (index, field, value) => {
    const updated = [...documents];
    updated[index][field] = value;
    setDocuments(updated);
  };

  const addDocument = () => {
    setDocuments([
      ...documents,
      { fileName: "", fileType: "image", file: null }
    ]);
  };

  const removeDocument = (index) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return toast.error("Invalid email format");
    }

    const today = new Date();
    const dob = new Date(form.dob);
    const age = today.getFullYear() - dob.getFullYear();
    if (age < 18) {
      return toast.error("Must be at least 18 years old");
    }

    if (documents.length < 2) {
      return toast.error("Minimum 2 documents required");
    }

    for (let doc of documents) {
      if (!doc.file) return toast.error("Upload all files");

      const allowed = ["image/jpeg", "image/png", "application/pdf"];
      if (!allowed.includes(doc.file.type)) {
        return toast.error("Only JPG, PNG, PDF allowed");
      }
    }

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      if (typeof form[key] === "object") {
        data.append(key, JSON.stringify(form[key]));
      } else {
        data.append(key, form[key]);
      }
    });

    documents.forEach((doc, i) => {
      data.append("documents", doc.file);
      data.append(`fileName_${i}`, doc.fileName);
      data.append(`fileType_${i}`, doc.fileType);
    });

    try {
      await submitFormAPI(data);
      toast.success("Form submitted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="title">MERN STACK MACHINE TEST</h2>

      <div className="form-row">
        <div className="form-group">
          <label>First Name*</label>
          <input name="firstName" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Last Name*</label>
          <input name="lastName" onChange={handleChange} required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Email*</label>
          <input name="email" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Date of Birth*</label>
          <input type="date" name="dob" onChange={handleChange} required />
        </div>
      </div>

      <h3>Residential Address</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Street 1*</label>
          <input name="street1" onChange={(e) => handleAddress(e, "residentialAddress")} />
        </div>
        <div className="form-group">
          <label>Street 2*</label>
          <input name="street2" onChange={(e) => handleAddress(e, "residentialAddress")} />
        </div>
      </div>

      <div className="same-address">
        <input
          type="checkbox"
          checked={form.sameAddress}
          onChange={(e) =>
            setForm({ ...form, sameAddress: e.target.checked })
          }
        />
        <label>Same as Residential Address</label>
      </div>

      <h3>Permanent Address</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Street 1*</label>
          <input
            disabled={form.sameAddress}
            name="street1"
            onChange={(e) => handleAddress(e, "permanentAddress")}
          />
        </div>
        <div className="form-group">
          <label>Street 2*</label>
          <input
            disabled={form.sameAddress}
            name="street2"
            onChange={(e) => handleAddress(e, "permanentAddress")}
          />
        </div>
      </div>

      <h3>Upload Documents</h3>

      {documents.map((doc, index) => (
        <div className="doc-row" key={index}>
          <input
            placeholder="File Name"
            value={doc.fileName}
            onChange={(e) =>
              handleDocChange(index, "fileName", e.target.value)
            }
          />

          <select
            value={doc.fileType}
            onChange={(e) =>
              handleDocChange(index, "fileType", e.target.value)
            }
          >
            <option value="image">Image</option>
            <option value="pdf">PDF</option>
          </select>

          <input
            type="file"
            onChange={(e) =>
              handleDocChange(index, "file", e.target.files[0])
            }
          />

          {index === 0 ? (
            <button type="button" className="add-btn" onClick={addDocument}>+</button>
          ) : (
            <button type="button" className="delete-btn" onClick={() => removeDocument(index)}>🗑</button>
          )}
        </div>
      ))}

      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;