import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Home from './assets/home';

function FormularioCadastro() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    dataFicha: '', nomeCompleto: '', dataNascimento: '', idade: '', sexo: '',
    nacionalidade: '', naturalidade: '', grauEscolaridade: '',
    ocupacao: '', estadoCivil: '', endereco: '', telefone: '',
    email: '', nomeResponsavel: '', telefoneResponsavel: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nome_completo: formData.nomeCompleto,
      data_nascimento: formData.dataNascimento,
      idade: formData.idade,
      sexo: formData.sexo,
      nacionalidade: formData.nacionalidade,
      naturalidade: formData.naturalidade,
      escolaridade: formData.grauEscolaridade,
      ocupacao: formData.ocupacao,
      estado_civil: formData.estadoCivil,
      endereco: formData.endereco,
      telefone: formData.telefone,
      email: formData.email,
      nome_responsavel: formData.nomeResponsavel,
      telefone_responsavel: formData.telefoneResponsavel
    };

    try {
      const resposta = await fetch('http://localhost:3000/cadastrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        alert("Sucesso: " + dados.mensagem);
        navigate('/');
      } else {
        alert("Falha ao salvar: " + dados.error);
      }
    } catch (erro) {
      console.error("Erro de conexão:", erro);
      alert("Não foi possível conectar ao servidor. Verifique se o back-end está rodando.");
    }
  };

  return (
      <div className="container-principal" style={{ position: 'relative', minHeight: '100vh' }}>

        {/* 🧭 SETA FLUTUANTE NO CANTO INFERIOR ESQUERDO */}
        <button
            type="button"
            onClick={() => navigate('/')}
            title="Voltar para o Menu Principal"
            style={{
              position: 'fixed',
              bottom: '30px',
              left: '30px',
              width: '50px',
              height: '50px',
              backgroundColor: '#d32f2f',
              color: '#fff',
              border: 'none',
              borderRadius: '50%',
              fontSize: '1.6rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(211, 47, 47, 0.3)',
              transition: 'transform 0.2s ease, background-color 0.2s ease',
              zIndex: 9999, // Garante que fica por cima de qualquer elemento
              paddingBottom: '4px' // Ajuste fino para centralizar a seta verticalmente
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#b71c1c';
              e.currentTarget.style.transform = 'scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#d32f2f';
              e.currentTarget.style.transform = 'scale(1)';
            }}
        >
          ←
        </button>

        <form className="ficha-form" onSubmit={handleSubmit}>
          {/* Cabeçalho original limpo, sem nada acima dele */}
          <div className="cabecalho">
            <h2>Ficha de Identificação</h2>
            <div className="campo-data">
              <label>Data atual:</label>
              <input type="date" name="dataFicha" value={formData.dataFicha} onChange={handleChange} />
            </div>
          </div>

          <h3>1. DADOS DE IDENTIFICAÇÃO</h3>

          <div className="linha-unica">
            <div className="campo">
              <label>NOME COMPLETO</label>
              <input type="text" name="nomeCompleto" value={formData.nomeCompleto} onChange={handleChange} />
            </div>
          </div>

          <div className="linha-tres-campos">
            <div className="campo">
              <label>DATA DE NASCIMENTO</label>
              <input type="date" name="dataNascimento" value={formData.dataNascimento} onChange={handleChange} />
            </div>
            <div className="campo">
              <label>IDADE</label>
              <input type="number" name="idade" value={formData.idade} onChange={handleChange} />
            </div>
            <div className="campo">
              <label>SEXO</label>
              <div className="radio-group">
                <label>
                  <input type="radio" name="sexo" value="Feminino" checked={formData.sexo === 'Feminino'} onChange={handleChange} />
                  Feminino
                </label>
                <label>
                  <input type="radio" name="sexo" value="Masculino" checked={formData.sexo === 'Masculino'} onChange={handleChange} />
                  Masculino
                </label>
              </div>
            </div>
          </div>

          <div className="linha-dupla">
            <div className="campo">
              <label>NACIONALIDADE</label>
              <input type="text" name="nacionalidade" value={formData.nacionalidade} onChange={handleChange} />
            </div>
            <div className="campo">
              <label>NATURALIDADE</label>
              <input type="text" name="naturalidade" value={formData.naturalidade} onChange={handleChange} />
            </div>
          </div>

          <div className="linha-tres-campos">
            <div className="campo">
              <label>GRAU DE ESCOLARIDADE</label>
              <input type="text" name="grauEscolaridade" value={formData.grauEscolaridade} onChange={handleChange} />
            </div>
            <div className="campo">
              <label>OCUPAÇÃO</label>
              <input type="text" name="ocupacao" value={formData.ocupacao} onChange={handleChange} />
            </div>
            <div className="campo">
              <label>ESTADO CIVIL</label>
              <input type="text" name="estadoCivil" value={formData.estadoCivil} onChange={handleChange} />
            </div>
          </div>

          <div className="linha-unica">
            <div className="campo">
              <label>ENDEREÇO</label>
              <input type="text" name="endereco" value={formData.endereco} onChange={handleChange} />
            </div>
          </div>

          <div className="linha-dupla">
            <div className="campo">
              <label>TELEFONE</label>
              <input type="tel" name="telefone" value={formData.telefone} onChange={handleChange} />
            </div>
            <div className="campo">
              <label>E-MAIL</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
          </div>

          <div className="linha-unica">
            <div className="campo">
              <label>NOME DO RESPONSÁVEL (CASO MENOR DE IDADE)</label>
              <input type="text" name="nomeResponsavel" value={formData.nomeResponsavel} onChange={handleChange} />
            </div>
          </div>

          <div className="linha-unica">
            <div className="campo">
              <label>TELEFONE DO RESPONSÁVEL</label>
              <input type="tel" name="telefoneResponsavel" value={formData.telefoneResponsavel} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn-salvar">Salvar Ficha</button>
        </form>
      </div>
  );
}

export default function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro" element={<FormularioCadastro />} />
        </Routes>
      </BrowserRouter>
  );
}