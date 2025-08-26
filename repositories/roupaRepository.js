import { conection } from '../conection.js';

export async function listarRoupas() {
    const comando = `
    SELECT * FROM roupa
    `
    const [registros] = await conection.query(comando)
    return registros;
}

export async function inserirRoupa(novaRoupa) {
    const comando =`
    INSERT INTO roupa (tipo_rp,mrc_rp,vl_roupa,qtd_estoque,promoção, tmh_roupa) 
    VALUES (?, ?, ?, ?, ? ,?)
    `;

    const [info] = await conection.query(comando, [
novaRoupa.tipo_rp,
novaRoupa.mrc_rp,
novaRoupa.vl_roupa,
novaRoupa.qtd_estoque,
novaRoupa.promoção,
novaRoupa.tmh_roupa
    ]);
    return info.insertId;
}

export async function consultarRoupa(id) {
    const comando = `
    SELECT * FROM roupa
    WHERE id_roupa = ?`

    const [registros] = await conection.query(comando, [id]);

    return registros [0];
}

export async function filtrarRoupa(mrc_rp) {
    const comando = `SELECT * FROM roupa
    WHERE mrc_rp like ?`

    const [registros] = await conection.query(comando, ['%'+mrc_rp+'%']);
    return registros;
}

export async function alterarRoupa(id, novosDados) {
    const comando = `UPDATE roupa
    SET tipo_rp = ?,
    mrc_rp = ?,
    vl_roupa = ?,
    qtd_estoque = ?,
    promoção = ?,
    tmh_roupa = ?
    id_roupa = ?
    `

    const [info] = await conection.query(comando, [
        novosDados.tipo_rp,
        novosDados.mrc_rp,
        novosDados.vl_roupa,
        novosDados.qtd_estoque,
        novosDados.promoção,
        novosDados.tmh_roupa,
        id
    ]);
}

export async function removarRoupa(id) {
    const comando = `DELETE FROM roupa
    WHERE id_roupa = ?`

    const [info] = await conection.query(comando, [id]);
}


export default {
    listarRoupas,
    inserirRoupa,
consultarRoupa,
filtrarRoupa,
alterarRoupa,
removarRoupa
};