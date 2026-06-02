const connection = require('../../config/db');

module.exports = (req, res) => {
    const { 
        nome_completo, data_nascimento, idade, sexo, 
        nacionalidade, naturalidade, escolaridade, 
        ocupacao, estado_civil, endereco, telefone, 
        email, nome_responsavel, telefone_responsavel 
    } = req.body;

    if (!nome_completo || !data_nascimento || !telefone) {
        return res.status(400).json({ 
            error: "Nome completo, data de nascimento e telefone são campos obrigatórios." 
        });
    }

    // Validação de lógica matemática (Idade)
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

    // Validação de formato (E-mail)
    if (email && (!email.includes('@') || !email.includes('.'))) {
        return res.status(400).json({ 
            error: "O formato do e-mail informado é inválido." 
        });
    }

    if (telefone) {
        // O comando .replace(/\D/g, '') apaga tudo que NÃO for número
        const telefoneLimpo = telefone.replace(/\D/g, '');

        
        if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
            return res.status(400).json({ 
                error: "O telefone deve conter o DDD e o número correto (10 ou 11 dígitos)." 
            });
        }
    }

    const sql = `INSERT INTO ficha 
        (nome_completo, data_nascimento, idade, sexo, nacionalidade, naturalidade, escolaridade, ocupacao, estado_civil, endereco, telefone, email, nome_responsavel, telefone_responsavel) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [
        nome_completo, data_nascimento, idade, sexo, 
        nacionalidade, naturalidade, escolaridade, 
        ocupacao, estado_civil, endereco, telefone, 
        email, nome_responsavel, telefone_responsavel
    ];

    connection.query(sql, valores, (err, result) => {
        if (err) {
            console.error("Erro ao salvar ficha:", err);
            return res.status(500).json({ error: "Erro ao salvar no banco" });
        }
        res.status(201).json({ mensagem: "Ficha cadastrada!", id: result.insertId });
    });
};