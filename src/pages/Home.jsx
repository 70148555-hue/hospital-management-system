import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

export default function Home() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getDocs(collection(db, "patients"));
      setPatients(data.docs.map((doc) => doc.data()));
    };

    fetchData();
  }, []);

  return (
    <Layout>
      <div style={styles.page}>
        
        {/* HERO */}
        <div style={styles.hero}>
          <h1>🏥 Hospital Management System</h1>
          <p>Smart Healthcare Dashboard for Patient Management</p>
        </div>

        {/* STATS */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <h2>{patients.length}</h2>
            <p>Total Patients</p>
          </div>

          <div style={styles.card}>
            <h2>12</h2>
            <p>Doctors</p>
          </div>

          <div style={styles.card}>
            <h2>5</h2>
            <p>Departments</p>
          </div>
        </div>

        {/* ACTIONS */}
        <div style={styles.actions}>
          <Link to="/create">
            <button style={styles.btn}>➕ Add Patient</button>
          </Link>

          <Link to="/patients">
            <button style={styles.btn2}>📋 View Patients</button>
          </Link>
        </div>

        {/* FOOTER */}
        <div style={styles.footer}>
          <p>© 2026 Hospital Management System | Developed for Web Engineering</p>
        </div>

      </div>
    </Layout>
  );
}

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "20px",

    /* BACKGROUND IMAGE */
    backgroundImage:
      "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    position: "relative",
  },

  hero: {
    background: "rgba(0,0,0,0.6)",
    color: "white",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    backdropFilter: "blur(6px)",
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
  },

  card: {
    background: "rgba(255,255,255,0.85)",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  },

  actions: {
    marginTop: "20px",
    textAlign: "center",
  },

  btn: {
    background: "#2563eb",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    marginRight: "10px",
    cursor: "pointer",
  },

  btn2: {
    background: "#0f172a",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  footer: {
    marginTop: "40px",
    textAlign: "center",
    color: "white",
    background: "rgba(0,0,0,0.6)",
    padding: "15px",
    borderRadius: "10px",
  },
};