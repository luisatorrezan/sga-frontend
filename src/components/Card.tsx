interface CardProps {
  title: string;
  value: number;
}

export default function Card({ title, value }: CardProps) {
  return (
    <div style={{
      flex: 1,
      backgroundColor: "#4facfe",
      color: "white",
      padding: "1.5rem",
      borderRadius: "12px",
      textAlign: "center",
      boxShadow: "0 6px 12px rgba(0,0,0,0.1)"
    }}>
      <h2>{title}</h2>
      <p>{value}</p>
    </div>
  );
}
