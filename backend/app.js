const express = require('express');
const cors = require('cors');
const agendamentoRoutes = require('./routes/agendamento');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/agendamentos', agendamentoRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
