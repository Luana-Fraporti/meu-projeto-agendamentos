import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Lista() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [statusInput, setStatusInput] = useState({});
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    carregarAgendamentos();
  }, []);

  const carregarAgendamentos = () => {
    axios.get('http://localhost:3001/api/agendamentos')
      .then(response => setAgendamentos(response.data))
      .catch(() => alert('Erro ao carregar os agendamentos.'));
  };

  const atualizarStatus = (protocolo) => {
    const dados = statusInput[protocolo] || {};

    // Validação para observações obrigatórias
    if ((dados.status === 'Concluído' || dados.status === 'Cancelado') && (!dados.observacoes || dados.observacoes.trim() === '')) {
      setMensagem('Observações são obrigatórias para os status Concluído ou Cancelado.');
      return;
    }

    if (!dados.status) {
      setMensagem('Selecione um novo status antes de atualizar.');
      return;
    }

    axios.put(`http://localhost:3001/api/agendamentos/${protocolo}/status`, dados)
      .then(res => {
        setMensagem(res.data.mensagem);
        carregarAgendamentos();
        setStatusInput(prev => ({ ...prev, [protocolo]: {} }));
      })
      .catch(err => {
        setMensagem(err.response?.data?.erro || 'Erro ao atualizar.');
      });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Lista de Agendamentos</h1>
      {mensagem && <p style={{ fontWeight: 'bold', color: 'blue' }}>{mensagem}</p>}
      {agendamentos.map((item, index) => (
        <div key={index} style={{ border: '1px solid gray', margin: '10px 0', padding: 10 }}>
          <p><strong>Protocolo:</strong> {item.protocolo}</p>
          <p><strong>Nome:</strong> {item.nome}</p>
          <p><strong>Endereço:</strong> {item.endereco}</p>
          <p><strong>Tipo de Material:</strong> {item.tipoMaterial}</p>
          <p><strong>Data da Coleta:</strong> {item.dataColeta}</p>
          <p><strong>Status:</strong> {item.status}</p>
          <p><strong>Última atualização:</strong> {item.atualizadoEm ? new Date(item.atualizadoEm).toLocaleString() : 'N/A'}</p>
          <p><strong>Observações:</strong> {item.observacoes}</p>

          <select
            value={statusInput[item.protocolo]?.status || ''}
            onChange={e => setStatusInput({
              ...statusInput,
              [item.protocolo]: {
                ...statusInput[item.protocolo],
                status: e.target.value
              }
            })}
          >
            <option value="">Selecionar novo status</option>
            <option value="Pendente">Pendente</option>
            <option value="Agendado">Agendado</option>
            <option value="Concluído">Concluído</option>
            <option value="Cancelado">Cancelado</option>
          </select>
          <br />
          <input
            type="text"
            placeholder="Observações (se necessário)"
            value={statusInput[item.protocolo]?.observacoes || ''}
            onChange={e => setStatusInput({
              ...statusInput,
              [item.protocolo]: {
                ...statusInput[item.protocolo],
                observacoes: e.target.value
              }
            })}
            style={{ width: '100%', marginTop: 5 }}
          />
          <br />
          <button
            style={{ marginTop: 5 }}
            onClick={() => atualizarStatus(item.protocolo)}
          >
            Atualizar Status
          </button>
        </div>
      ))}
    </div>
  );
}

export default Lista;
