const connection = require('../../config/db');

module.exports = (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ error: "O ID do paciente é obrigatório para realizar a exclusão." });
    }

    const sql = 'DELETE FROM ficha WHERE id = ?';
    
    connection.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Erro ao deletar:", err);
            return res.status(500).json({ error: "Erro interno ao remover a ficha do banco." });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Nenhuma ficha encontrada com este ID para exclusão." });
        }

        res.status(200).json({ mensagem: "Ficha removida com sucesso!" });
    });
};