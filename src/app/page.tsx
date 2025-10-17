"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column" }}>
      <h1>Bem-vinda ao SGA - Curso Polyglot</h1>
      <button
        style={{
          padding: "1rem 2rem",
          marginTop: "1rem",
          backgroundColor: "#4facfe",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
        onClick={() => router.push("/login")}
      >
        Login
      </button>
    </div>
  );
}
