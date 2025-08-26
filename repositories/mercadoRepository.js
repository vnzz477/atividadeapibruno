import { conection } from '../conection.js';

export async function listarMercado() {
  const comando = `SELECT * FROM mercado`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirMercado(mercado) {
  const comando = `
    INSERT INTO mercado (nm_Produto, vl_produto, etq_disponivel, qtd_funcionarios, qtd_clientes, dt_compra)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const [info] = await conection.query(comando, [
    mercado.nm_produto,
    mercado.vl_produto,
    mercado.etq_disponivel,
    mercado.qtd_funcionarios,
    mercado.qtd_clientes,
    mercado.dt_compra
  ]);
  return info.insertId;
}

export async function consultarMercado(id) {
  const comando = `SELECT * FROM mercado
  WHERE id_mercado = ?`

  const [registros] = await conection.query(comando, [id]);

  return registros [0];
}

export async function filtrarPorNome(nm_produto) {
  const comando = `SELECT * FROM mercado
  WHERE nm_produto like ?`

  const [registros] = await conection.query(comando, ["%"+nm_produto+"%"]);
  return registros;
}

export async function alterarMercado(id, novosDados) {
  const comando = `UPDATE mercado
  SET nm_produto = ?,
  vl_produto = ?,
  etq_disponivel = ?,
  qtd_funcionarios = ?,
  qtd_clientes = ?,
  dt_compra = ? 
  WHERE id_mercado = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.nm_produto,
    novosDados.vl_produto,
    novosDados.etq_disponivel,
    novosDados.qtd_funcionarios,
    novosDados.qtd_clientes,
    novosDados.dt_compra,
    id
  ])
}

export async function removerMercado(id) {
  const comando = `DELETE FROM mercado
  WHERE id_mercado = ?`

  const [info] = await conection.query(comando,[id]);
}

export default {
    listarMercado,
    inserirMercado,
    consultarMercado,
    filtrarPorNome,
    alterarMercado,
    removerMercado

};