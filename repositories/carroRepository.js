import { conection } from '../conection.js';

export async function listarCarros() {
  const comando = `SELECT * FROM carro`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirCarro(novoCarro) {
  const comando = `
  INSERT INTO carro (ds_marca,ds_modelo,nr_ano,vl_preco,img_carro,dt_inclusao) VALUES
  (?,?,?,?,?,?)
  `;

  const [info] = await conection.query(comando, [
    novoCarro.ds_marca,
    novoCarro.ds_modelo,
    novoCarro.nr_ano,
    novoCarro.vl_preco,
    novoCarro.img_carro,
    novoCarro.dt_inclusao
  ]);
  return info.insertId;
}

export async function consultarCarro(id) {
  const comando = `SELECT * FROM carro
  WHERE id_carro = ?`

  const [registros] = await conection.query(comando,[id])

  return registros [0];
}

export async function  filtrarPorNome(ds_marca) {
  const comando = `SELECT * FROM carro
  WHERE ds_marca like ?`

  const [registros] = await conection.query(comando, ["%"+ds_marca+"%"])
return registros;
}

export async function alterarCarro(id, novosDados) {
  const comando = `UPDATE carro
  SET ds_marca = ?,
  ds_modelo = ?,
  nr_ano = ?,
  vl_preco = ?,
  img_carro = ?,
  dt_inclusao = ?
  WHERE id_carro = ?
  `

  const [info] = await conection.query(comando, [
    novosDados.ds_marca,
    novosDados.ds_modelo,
    novosDados.nr_ano,
    novosDados.vl_preco,
    novosDados.img_carro,
    novosDados.dt_inclusao,
id
  ]);
}

export async function removerCarro(id) {
  const comando = `DELETE FROM carro
  WHERE id_carro = ?`

  const [info] = await conection.query(comando, [id])
}

export default {
    listarCarros,
    inserirCarro,
    consultarCarro,
    filtrarPorNome,
    alterarCarro,
    removerCarro
};