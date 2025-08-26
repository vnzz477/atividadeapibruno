import { conection } from "../conection.js";

export async function listarViagem() {
    const comando = `
    SELECT * FROM viagem`

    const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirViagem(novaViagem) {
    const comando = `INSERT INTO viagem
    (nm_saida,nm_destino,qtd_passageiros,dt_viagem,cl_viagem) VALUES
    (?,?,?,?,?)`

    const [info] = await conection.query(comando, [
        novaViagem.nm_saida,
        novaViagem.nm_destino,
        novaViagem.qtd_passageiros,
        novaViagem.dt_viagem,
        novaViagem.cl_viagem
    ])
    return info.insertId;
}

export async function consltarViagem(id) {
    const comando = `
    SELECT * FROM viagem
    WHERE id_viagem = ?`

    const [registros] = await conection.query(comando, [id])

    return registros [0];
}

export async function filtrarPorNome(nm_destino) {
    const comando = `
    SELECT * FROM viagem
    WHERE nm_destino like ?`

    const [registros] = await conection.query(comando, ["%"+nm_destino+"%"]);
    return registros;
}

export async function alterarViagem(id, novosDados) {
    const comando = `UPDATE viagem
    SET nm_saida = ?,
    nm_destino = ?,
    qtd_passageiros = ?,
    dt_viagem = ?,
    cl_viagem = ?
    WHERE id_viagem = ?`

const [info] = await conection.query(comando,[
    novosDados.nm_saida,
    novosDados.nm_destino,
    novosDados.qtd_passageiros,
    novosDados.dt_viagem,
    novosDados.cl_viagem,
id
])
}

export async function reomoverViagem(id) {
    const comando = `DELETE FROM viagem
    WHERE id_viagem = ?`
    
    const [info] = await conection.query(comando, [id])
}

export default {
    listarViagem,
    inserirViagem,
    consltarViagem,
    filtrarPorNome,
    alterarViagem,
    reomoverViagem
}

