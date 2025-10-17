"use client";

import { useCursos } from "../../hooks/useCursos";
import { useEffect, useState } from "react";
import api from "../../services/api";
import Card from "../../components/Card";
import Table from "../../components/Table";
import styles from "./page.module.css";

export default function Dashboard() {
  const cursos = useCursos();
  const [turmas, setTurmas] = useState<any[]>([]);
  const [alunos, setAlunos] = useState<any[]>([]);

  useEffect(() => {
    api.get("/turmas").then(res => setTurmas(res.data)).catch(console.log);
    api.get("/alunos").then(res => setAlunos(res.data)).catch(console.log);
  }, []);

  return (
    <div className={styles.container}>
      <h1>Dashboard do Coordenador</h1>

      <div className={styles.cards}>
        <Card title="Cursos" value={cursos.length} />
        <Card title="Turmas" value={turmas.length} />
        <Card title="Alunos" value={alunos.length} />
      </div>

      <h2>Cursos</h2>
      <Table headers={["nome", "descricao"]} data={cursos} />

      <h2>Turmas</h2>
      <Table headers={["nome", "curso"]} data={turmas.map(t => ({ nome: t.nome, curso: t.curso }))} />

      <h2>Alunos</h2>
      <Table headers={["nome", "email"]} data={alunos.map(a => ({ nome: a.nome, email: a.email }))} />
    </div>
  );
}
