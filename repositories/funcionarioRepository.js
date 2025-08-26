import { conection } from "../conection.js";

export async function listarFuncionario() {
    const comando = `
    SELECT * FROM funcionario`

    const [registros] = await conection.query(comando);
    return registros;
}

export async function inserirFuncionario(novoFuncionario) {
    const comando = `INSERT INTO funcionario (vl_salario,nm_funcionario,ds_cargo,dt_contratado,nm_setor) VALUES
    (?,?,?,?,?)`

    const [info] = await conection.query (comando, [
        novoFuncionario.vl_salario,
        novoFuncionario.nm_funcionario,
        novoFuncionario.ds_cargo,
        novoFuncionario.dt_contratado,
        novoFuncionario.nm_setor
    ]);

    return info.insertId;
}

export async function consultarFuncionario(id) {
    const comando = `SELECT * FROM funcionario
    WHERE id_funcionario = ?`;

    const [registros] = await conection.query (comando, [id]);

    return registros [0];
}

export async function filtrarPorNome(nm_funcionario) {
    const comando = `SELECT * FROM 
    WHERE nm_funcionario like ?`

    const [registros] = await conection.query (comando, ["%"+nm_funcionario+"%"])
    return registros;
}

export async function  alterarFuncionario(id, novosDados) {
    const comando = `
    UPDATE funcionario = ?
    SET vl_salario = ?
    nm_funcionario = ? 
    ds_cargo = ?
    dt_contratado = ?
    nm_setor = ?
    WHERE id_funcionario = ?`

    const [info] = await conection.query(comando, [
        novosDados.vl_salario,
        novosDados.nm_funcionario,
        novosDados.ds_cargo,
        novosDados.dt_contratado,
        novosDados.dt_contratado,
        novosDados.nm_setor,
        id
    ]);
}

export async function  removerFuncionario(id) {
    const comando = `DELETE FROM funcionario
    WHERE id_funciorio = ?`

    const [info] = await conection.query(comando,[id]);
}

export default {
    listarFuncionario,
    inserirFuncionario,
    consultarFuncionario,
    filtrarPorNome,
    alterarFuncionario,
    removerFuncionario
}