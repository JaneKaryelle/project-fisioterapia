require('dotenv').config();
const mysql = require('mysql2');

// Criando um pool de conexões estável
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Essa linha abaixo resolve o erro de Public Key que dá no Windows/MySQL 8
    authPlugins: {
        mysql_clear_password: () => () => Buffer.from(process.env.DB_PASSWORD + '\0')
    }
});

// Testa a conexão ao iniciar o servidor
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Erro ao conectar ao MySQL:', err);
        return;
    }
    console.log('Connected to local database! 🏥');
    connection.release(); // Libera a conexão de teste
});

module.exports = pool;