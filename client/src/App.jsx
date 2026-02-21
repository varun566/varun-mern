import { useEffect, useState } from "react";

export default function App() {
  const [health, setHealth] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL || "http://localhost:8000";
    fetch(`${base}/api/health`)
      .then((r) => r.json())
      .then(setHealth)
      .catch((e) => setErr(e.message));
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1>Hayroo 🛒</h1>
      <p>Frontend is alive. Backend status below:</p>

      {err && <pre>❌ {err}</pre>}
      {health ? (
        <pre>{JSON.stringify(health, null, 2)}</pre>
      ) : (
        <p>Loading health check...</p>
      )}
    </div>
  );
}