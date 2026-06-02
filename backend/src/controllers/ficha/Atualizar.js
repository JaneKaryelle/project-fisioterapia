const connection = require('../../config/db');

module.exports = (req, res) => {
    const { id } = req.params;
    const { 
        nome_completo, data_nascimento, idade, sexo, 
        nacionalidade, naturalidade, escolaridade, 
        ocupacao, estado_civil, endereco, telefone, 
        email, nome_responsavel, telefone_responsavel 
    } = req.body;

    if (!id) {
        return res.status(400).json({ 
            error: "O ID do paciente é obrigatório para realizar a atualização." 
        });
    }

    if (!nome_completo || !data_nascimento || !telefone) {
        return res.status(400).json({ 
            error: "Nome completo, data de nascimento e telefone são campos obrigatórios." 
        });
    }

    
    if (idade < 0 || idade > 130) {
        return res.status(400).json({ 
            error: "Por favor, informe uma idade válida." 
        });
    }

    if (idade < 18 && (!nome_responsavel || !telefone_responsavel)) {
        return res.status(400).json({ 
            error: "Para pacientes menores de 18 anos, os dados e o telefone do responsável são obrigatórios." 
        });
    }

    if (email && (!email.includes('@') || !email.includes('.'))) {
        return res.status(400).json({ 
            error: "O formato do e-mail informado é inválido." 
        });
    }

    if (telefone) {
        const telefoneLimpo = telefone.replace(/\D/g, '');
        if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
            return res.status(400).json({ 
                error: "O telefone deve conter o DDD e o número correto (10 ou 11 dígitos)." 
            });
        }
    }

    const sql = `UPDATE ficha SET 
        nome_completo = ?, data_nascimento = ?, idade = ?, sexo = ?, 
        nacionalidade = ?, naturalidade = ?, escolaridade = ?, 
        ocupacao = ?, estado_civil = ?, endereco = ?, telefone = ?, 
        email = ?, nome_responsavel = ?, telefone_responsavel = ? 
        WHERE id = ?`;

    const valores = [
        nome_completo, data_nascimento, idade, sexo, 
        nacionalidade, naturalidade, escolaridade, 
        ocupacao, estado_civil, endereco, telefone, 
        email, nome_responsavel, telefone_responsavel, 
        id 
    ];

    connection.query(sql, valores, (err, result) => {
        if (err) {
            console.error("Erro ao atualizar:", err);
            return res.status(500).json({ error: "Erro ao atualizar ficha" });
        }
        res.status(200).json({ mensagem: "Ficha atualizada com sucesso!" });
    });
};