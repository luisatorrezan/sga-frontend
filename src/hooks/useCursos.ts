import { useEffect, useState } from "react";
import api from "../services/api";

export function useCursos() {
  const [cursos, setCursos] = useState<any[]>([]);

  useEffect(() => {
    api.get("/cursos")
      .then(res => setCursos(res.data))
      .catch(err => console.log(err));
  }, []);

  return cursos;
}
