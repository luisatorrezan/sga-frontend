"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";
import Table from "../../components/Table";

export default function MinhasTurmas() {
  const [turmas, setTurmas] = useState<any[]>([]);
  const [selectedTurma, setSelectedTurma] = useState<any | null>(null);
  const [notas, setNotas] = useState<any[]>([]);

  useEffect(() => {
    api.get("/turmas/minhas")
      .then(res => setTurmas(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    if (selectedTurma) {
      api.get(`/turmas/${selectedTurma._id}/alunos`)
        .then(res => setNotas(res.data.map((a: any) => ({ aluno: a.nome, nota: a.nota || 0, faltas: a.faltas || 0 }))))
        .catch(err => console.log(err));
    }
  }, [selectedTurma]);

  const handleChange = (index: number, field: "nota" | "faltas", value: number) => {
    const newNotas = [...notas];
    newNotas[index][field] = value;
    setNotas(newNotas);
  };

  const handleSave = async () => {
    if (!selectedTurma) return;
    try {
      await api.post(`/turmas/${selectedTurma._id}/lancar`, { alunos: notas });
      alert("Notas e faltas atualizadas com sucesso!");
    } catch {
      alert("Erro ao salvar notas e faltas");
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Minhas Turmas</h1>

      <select onChange={e => setSelectedTurma(turmas.find(t => t._id === e.target.value))} defaultValue="">
        <option value="" disabled>Selecione uma turma</option>
        {turmas.map(t => <option key={t._id} value={t._id}>{t.nome}</option>)}
      </select>

      {selectedTurma && (
        <div style={{ marginTop: "1rem" }}>
          <h2>Alunos da turma: {selectedTurma.nome}</h2>
          <Table
            headers={["aluno", "nota", "faltas"]}
            data={notas.map((n, i) => ({
              aluno: n.aluno,
              nota: <input type="number" value={n.nota} onChange={e => handleChange(i, "nota", Number(e.target.value))} style={{ width: "50px" }} />,
              faltas: <input type="number" value={n.faltas} onChange={e => handleChange(i, "faltas", Number(e.target.value))} style={{ width: "50px" }} />
            }))}
          />
          <button onClick={handleSave} style={{ marginTop: "1rem", padding: "0.5rem 1rem", backgroundColor: "#4facfe", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
            Salvar
          </button>
        </div>
      )}
    </div>
  );
}
