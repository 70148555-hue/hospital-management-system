import { useState } from "react";
import Layout from "../components/Layout";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function Create() {
  const [form, setForm] = useState({ image: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    await addDoc(collection(db, "patients"), form);
    alert("Patient Added");
  };

  return (
    <Layout>
      <h2>Add Patient</h2>

      <div className="card">
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="age" placeholder="Age" onChange={handleChange} />
        <input name="disease" placeholder="Disease" onChange={handleChange} />
        <input name="image" placeholder="Image URL" onChange={handleChange} />

        <button className="btn" onClick={submit}>
          Save Patient
        </button>
      </div>
    </Layout>
  );
}