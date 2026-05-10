import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc
} from "firebase/firestore";
import { Link } from "react-router-dom";

export default function ViewAll() {
  const [patients, setPatients] = useState([]);

  // ✅ REAL-TIME CLEAN FETCH (NO CACHE, NO DUMMY)
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "patients"), (snapshot) => {
      const cleanData = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }));

      setPatients(cleanData);
    });

    return () => unsub();
  }, []);

  // ✅ DELETE (instant UI update via onSnapshot)
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "patients", id));
  };

  return (
    <Layout>
      <h2>Patients List</h2>

      {patients.length === 0 ? (
        <p>No patients found (database is clean)</p>
      ) : (
        patients.map((p) => (
          <div key={p.id} style={styles.card}>
            <h3>{p.name}</h3>
            <p>Age: {p.age}</p>
            <p>Disease: {p.disease}</p>

            <Link to={`/patient/${p.id}`}>
              <button style={styles.btn}>View</button>
            </Link>

            <Link to={`/edit/${p.id}`}>
              <button style={styles.btn}>Edit</button>
            </Link>

            <button
              onClick={() => handleDelete(p.id)}
              style={styles.delete}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </Layout>
  );
}

const styles = {
  card: {
    background: "white",
    padding: 15,
    margin: 10,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  btn: {
    marginRight: 10,
    padding: "5px 10px"
  },
  delete: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px"
  }
};