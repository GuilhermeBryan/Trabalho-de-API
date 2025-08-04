import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

app.post('/criaremprestimo', async (req, res) => {
  const { nome, autor, devolucao, usuario } = req.body;
  try {
    const novoEmprestimo = await prisma.emprestimo.create({data: {nome, autor, devolucao: new Date(devolucao), usuario}
    });
    res.status(201).json(novoEmprestimo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.get('/listaemprestimo', async (req, res) => {
  try {
    const listaEmprestimos = await prisma.emprestimo.findMany();
    res.status(200).json(listaEmprestimos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/atualizaremprestimo/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, autor, devolucao, usuario } = req.body;

  try {
    const emprestimoAtualizado = await prisma.emprestimo.update({
      where: { id: Number(id) },data: {nome,autor,devolucao: new Date(devolucao),usuario,
      },
    });

    res.status(200).json(emprestimoAtualizado);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.delete('/apagaemprestimo/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const emprestimoApagado = await prisma.emprestimo.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ mensagem: 'Empréstimo apagado com sucesso.', emprestimo: emprestimoApagado });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao apagar o empréstimo: ' + err.message });
  }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
