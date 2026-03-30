import express from "express";
import type { Request, Response } from "express";
import swaggerRouter from "./api/swagger";

const app = express();
const PORT = 3000;

type Musica = {
  nome: string;
  cantor: string;
};

let musicas: Musica[] = [];

app.use(express.json());

app.use("/api", swaggerRouter);

app.post("/musicas/:nome/:cantor", (req: Request<{ nome: string; cantor: string }>, res: Response) => {
  const { nome, cantor } = req.params;

  if (!nome?.trim() || !cantor?.trim()) {
    return res
      .status(400)
      .json({ message: "Nome da música e cantor são obrigatórios." });
  }

  musicas.push({ nome: nome.trim(), cantor: cantor.trim() });
  res.status(201).json({ 
    message: "Música adicionada com sucesso!",
    musica: { nome, cantor }
  });
});

app.put("/musicas/:index", (req: Request<{ index: string }>, res: Response) => {
  const index = parseInt(req.params.index);
  const { nome, cantor } = req.body;

  if (isNaN(index) || index < 0 || index >= musicas.length) {
    return res.status(404).json({ message: "Música não encontrada." });
  }

  if (!nome?.trim() || !cantor?.trim()) {
    return res
      .status(400)
      .json({ message: "Nome da música e cantor são obrigatórios." });
  }

  musicas[index] = { nome: nome.trim(), cantor: cantor.trim() };
  res.json({ message: "Música atualizada com sucesso!", musica: musicas[index] });
});

app.delete("/musicas/:index", (req: Request<{ index: string }>, res: Response) => {
  const index = parseInt(req.params.index);

  if (isNaN(index) || index < 0 || index >= musicas.length) {
    return res.status(404).json({ message: "Música não encontrada." });
  }

  const musicaRemovida = musicas.splice(index, 1);
  res.json({ message: "Música removida com sucesso!", musica: musicaRemovida[0] });
});

app.get("/musicas", (req, res) => {
  res.json(musicas);
});

app.get("/musicas/cantor/:cantor", (req: Request, res: Response) => {
  const { cantor } = req.params as { cantor: string };

  const musicasDoCantor = musicas.filter(
    (m) => m.cantor.toLowerCase() === cantor.toLowerCase()
  );

  res.json({
    cantor,
    total: musicasDoCantor.length,
    musicas: musicasDoCantor,
  });
});

app.get("/", (req, res) => {
  res.send("Hello com Bun ");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});