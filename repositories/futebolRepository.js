import { conection } from "../conection.js";

export async function listarFutebol() {
    const comando = `
    SELECT * FROM futebol`;

    const [registros] = await conection.query(comando);
    return registros;
}


export async function inserirFutebol(novoFutebol) {
    const comando = `INSERT INTO futebol (nome,cidade,estado,pais,ano_fundacao,estadio,capacidade_estadio,tecnico,liga) VALUES
    (?,?,?,?,?,?,?,?,?)`

    const [info] = await conection.query(comando, [
        novoFutebol.nome,
        novoFutebol.cidade,
        novoFutebol.estado,
        novoFutebol.pais,
        novoFutebol.ano_fundacao,
        novoFutebol.estadio,
        novoFutebol.capacidade_estadio,
        novoFutebol.tecnico,
        novoFutebol.liga
    ])

    return info.insertId;
}


export async function consultarFutebol(id) {
    const comando = `
    SELECT * FROM futebol
    WHERE id = ?`

    const [registros] = await conection.query(comando, [id]);

    return registros[0];
}

export async function filtrarPorNome(nome) {
   const comando = `SELECT * 
   FROM futebol
   WHERE nome like ?` 
   
   const [registros] = await conection.query(comando, ["%"+nome+"%"])
   return registros;
}

export async function alterarFutebol(id, novosDados) {
    const comando = ` UPDATE futebol
    SET nome = ?,
   cidade = ?,
    estado = ?,
    pais = ?,
    ano_fundacao = ?,
    estadio = ?,
    capacidade_estadio = ?,
    tecnico = ?,
    liga = ?
    WHERE id = ?`

    const [info] = await conection.query(comando, [
        novosDados.nome,
        novosDados.cidade,
        novosDados.estado,
        novosDados.pais,
        novosDados.ano_fundacao,
        novosDados.estadio,
        novosDados.capacidade_estadio,
        novosDados.tecnico,
        novosDados.liga,
        id   
    ])
}

export async function removerFutebol(id) {
    
const comando = `
DELETE FROM futebol
WHERE id = ?`


const [info] = await conection.query(comando, [id]);
}

export default {
    listarFutebol,
    inserirFutebol,
    consultarFutebol,
    filtrarPorNome,
    alterarFutebol,
    removerFutebol
};