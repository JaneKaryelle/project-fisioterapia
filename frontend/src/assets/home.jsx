import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate(); // Controla a navegação por funções

    return (
        <div className="container-principal">
            <div className="ficha-form" style={{ textAlign: 'center', maxWidth: '600px' }}>

                {/* Cabeçalho da Home */}
                <div className="cabecalho" style={{ borderRadius: '12px', margin: '-30px -30px 30px -30px', justifyContent: 'center' }}>
                    <h2>Sistema de Fisioterapia 🏥</h2>
                </div>

                <h3 style={{ fontSize: '1.4rem', marginBottom: '10px', color: '#d32f2f', fontWeight: 'bold' }}>
                    Bem-vindo ao Painel de Controle
                </h3>
                <p style={{ color: '#666', marginBottom: '30px' }}>Selecione a ação que deseja realizar no sistema:</p>

                {/* Botões de Ação limpos e usando o CSS original */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <button className="btn-salvar" onClick={() => navigate('/cadastro')}>
                        📝 CADASTRAR NOVA FICHA
                    </button>

                    <button
                        className="btn-salvar"
                        style={{ backgroundColor: '#fff', color: '#d32f2f', border: '2px solid #d32f2f' }}
                        onClick={() => alert('Em breve: Tela de listagem de fichas!')}
                    >
                        📋 VISUALIZAR FICHAS CADASTRADAS
                    </button>
                </div>

            </div>
        </div>
    );
}