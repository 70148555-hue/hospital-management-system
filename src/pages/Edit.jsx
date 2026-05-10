import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import Layout from "../components/Layout";

export default function Edit() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "",
    age: "",
    disease: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ref = doc(db, "patients", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setForm(snap.data());
        }
      } catch (error) {
        console.log(error);
      }

      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleUpdate = async () => {
    try {
      const ref = doc(db, "patients", id);
      await updateDoc(ref, form);

      alert("Patient updated successfully!");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      {loading ? (
        <h3>Loading...</h3>
      ) : (
        <div className="card">
          <h2>✏️ Edit Patient</h2>

          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Name"
          />

          <input
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            placeholder="Age"
          />

          <input
            value={form.disease}
            onChange={(e) =>
              setForm({ ...form, disease: e.target.value })
            }
            placeholder="Disease"
          />

          <button className="btn" onClick={handleUpdate}>
            Update Patient
          </button>
        </div>
      )}
    </Layout>
  );
}