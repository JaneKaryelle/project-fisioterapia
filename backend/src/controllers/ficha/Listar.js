const connection = require('../../config/db');

module.exports = (req, res) => {

    const sql = 'SELECT * FROM ficha';
    
    connection.query(sql, (err, results) => {
        // Tratamento de erro interno (se o banco cair)
        if (err) {
            console.error("Erro ao listar:", err);
            return res.status(500).json({ error: "Erro interno ao buscar as fichas no banco." });
        }

        // Tratamento de estado vazio (banco sem dados)
        if (results.length === 0) {
     
            return res.status(200).json({ 
                mensagem: "Nenhuma ficha cadastrada até o momento.",
                dados: [] 
            });
        }

        res.status(200).json(results);
    });
};