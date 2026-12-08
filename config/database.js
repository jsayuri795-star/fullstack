console.log('DATABASE.JS FOI CARREGADO');
const mysql = require('mysql2/promise');
const path = require('path');
const dotenv = require('dotenv');

// Localiza explicitamente o .env na raiz do projeto
const resultado = dotenv.config({
    path: path.resolve(__dirname, '../.env'),
    override: true
});

// Diagnóstico
console.log('Arquivo .env:', resultado.error ? 'ERRO AO CARREGAR' : 'CARREGADO');
console.log('DB_HOST:', JSON.stringify(process.env.DB_HOST));
console.log('DB_USER:', JSON.stringify(process.env.DB_USER));
console.log('DB_NAME:', JSON.stringify(process.env.DB_NAME));

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
