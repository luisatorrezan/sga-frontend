interface TableProps {
  headers: string[];
  data: any[];
}

export default function Table({ headers, data }: TableProps) {
  return (
    <table style={{
      width: "100%",
      borderCollapse: "collapse",
      marginBottom: "2rem",
      backgroundColor: "white",
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <thead>
        <tr>
          {headers.map(h => (
            <th key={h} style={{ padding: "0.75rem 1rem", backgroundColor: "#4facfe", color: "white" }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
            {headers.map(h => (
              <td key={h} style={{ padding: "0.75rem 1rem" }}>
                {row[h] || row[h] === 0 ? row[h] : "-"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
