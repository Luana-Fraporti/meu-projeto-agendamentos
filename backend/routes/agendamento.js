const express = require('express');
const router = express.Router();

let agendamentos = [];

router.post('/', (req, res) => {
  const { nome, endereco, tipoMaterial, dataColeta, telefone } = req.body;
  if (!nome || !endereco || !tipoMaterial || !dataColeta || !telefone) {
    return res.status(400).json({ erro: 'Campos obrigatórios ausentes.' });
  }

  const protocolo = `PRT-${Math.floor(Math.random() * 1000000)}`;
  const novo = { protocolo, nome, endereco, tipoMaterial, dataColeta, telefone, status: 'Pendente', criadoEm: new Date(), atualizadoEm: null, observacoes: '' };
  agendamentos.push(novo);
  res.status(201).json(novo);
});

router.get('/', (req, res) => {
  res.json(agendamentos);
});

router.put('/:protocolo/status', (req, res) => {
  const { protocolo } = req.params;
  const { status, observacoes } = req.body;

  const agendamento = agendamentos.find(a => a.protocolo === protocolo);
  if (!agendamento) return res.status(404).json({ erro: 'Agendamento não encontrado.' });

  if (!['Pendente', 'Agendado', 'Concluído', 'Cancelado'].includes(status)) {
    return res.status(400).json({ erro: 'Status inválido.' });
  }

  if ((status === 'Concluído' || status === 'Cancelado') && (!observacoes || observacoes.trim() === '')) {
    return res.status(400).json({ erro: 'Observações obrigatórias para esse status.' });
  }

  agendamento.status = status;
  agendamento.atualizadoEm = new Date();
  if (observacoes) agendamento.observacoes = observacoes;

  res.json({ mensagem: 'Status atualizado com sucesso.', agendamento });
});

module.exports = router;
