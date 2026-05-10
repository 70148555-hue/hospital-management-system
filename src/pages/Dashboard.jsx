import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { PieChart, Pie, Cell } from "recharts";

export default function Dashboard() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const data = await getDocs(collection(db, "patients"));
      setPatients(data.docs.map((d) => d.data()));
    };

    fetch();
  }, []);

  const data = [
    { name: "Total Patients", value: patients.length },
    { name: "Flu", value: patients.filter(p => p.disease === "Flu").length },
    { name: "Fever", value: patients.filter(p => p.disease === "Fever").length }
  ];

  return (
    <Layout>
      <h1>Dashboard</h1>

      <div className="card">
        <h3>Total Patients: {patients.length}</h3>
      </div>

      <PieChart width={300} height={300}>
        <Pie data={data} dataKey="value" outerRadius={100}>
          <Cell fill="#2563eb" />
          <Cell fill="#22c55e" />
          <Cell fill="#f59e0b" />
        </Pie>
      </PieChart>
    </Layout>
  );
}