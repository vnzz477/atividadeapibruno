import { conection } from "../conection.js";

export async function listarPizza(){
    const comando = `
    SELECT * FROM pizza`

    const [registros] = await conection.query(comando)
    return registros;
}

export async function inserirPizza(novaPizza) {
    const comando = `
    INSERT INTO pizza (sbr_pizza,nm_pizzaria,qtd_pizzas,vl_pizza,br_pizza) VALUES
    (?,?,?,?,?)`

    const [info] = await conection.query(comando, [
        novaPizza.sbr_pizza,
        novaPizza.nm_pizzaria,
        novaPizza.qtd_pizzas,
        novaPizza.vl_pizza,
        novaPizza.br_pizza
    ])

    return info.insertId;
}

export async function consultarPizza(id) {
    const comando = `
    SELECT * FROM pizza
    WHERE id_pizza = ?`

    const [registros] = await conection.query(comando , [id])

    return registros [0];
}

export async function filtrarPorNome(sbr_pizza) {
    const comando = `
    SELECT * FROM pizza
    WHERE sbr_pizza like ?`

    const [registros] = await conection.query (comando, [`%${sbr_pizza}%`])
return registros;
}

export async function alterarPizza(id, novosDados){
    const comando = `
    UPDATE pizza
    SET sbr_pizza = ?,
        nm_pizzaria = ?,
        qtd_pizzas = ?,
        vl_pizza = ?,
        br_pizza = ?
    WHERE id_pizza = ?`;

    const [info] = await conection.query(comando, [
        novosDados.sbr_pizza,
        novosDados.nm_pizzaria,
        novosDados.qtd_pizzas,
        novosDados.vl_pizza,
        novosDados.br_pizza,
        id
    ]);
}


export async function removerPizza(id){
    const comando = `DELETE FROM pizza
    WHERE id_pizza = ?`

    const [info] = await conection.query(comando,[id]);
}

export default {
    listarPizza,
    inserirPizza,
    consultarPizza,
    filtrarPorNome,
    alterarPizza,
    removerPizza
}