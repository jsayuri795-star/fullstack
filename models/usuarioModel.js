
const db = require("../config/database.js");
const cripto = require("../utils/cripto.js");

const cadastrar = async ({ nome, email, senha, isAdmin = false }) => {

    if (!nome || !email || !senha) {
        throw new Error("Preencha todos os campos");
    }

    const senhaHash = cripto.gerarHash(senha);

    const [resultado] = await db.query(
        "INSERT INTO usuarios (nome, email, senha, isadmin) VALUES (?, ?, ?, ?)",
        [nome.trim(), email.trim(), senhaHash, Boolean(isAdmin)]
    );

    return {
        id: resultado.insertId,
        nome,
        email,
        isAdmin
    };
};

const login = async ({ email, senha }) => {

    if (!email || !senha) {
        throw new Error("Informe e-mail e senha");
    }

    const [linha] = await db.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email.trim()]
    );

    if (linha.length === 0) {
        return [];
    }

    if (!cripto.verificarSenha(senha, linha[0].senha)) {
        return [];
    }

    delete linha[0].senha;

    return linha;
};

module.exports = {
    cadastrar,
    login
};
