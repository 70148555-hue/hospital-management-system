import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import Layout from "../components/Layout";

export default function Single() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const ref = doc(db, "patients", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setPatient(snap.data());
        } else {
          setPatient(null);
        }
      } catch (error) {
        console.log(error);
      }

      setLoading(false);
    };

    fetchPatient();
  }, [id]);

  return (
    <Layout>
      {loading ? (
        <h3>Loading patient...</h3>
      ) : patient ? (
        <div className="card">
          <h2>👤 {patient.name}</h2>
          <p>🧓 Age: {patient.age}</p>
          <p>🩺 Disease: {patient.disease}</p>
        </div>
      ) : (
        <h3>No patient found</h3>
      )}
    </Layout>
  );
}