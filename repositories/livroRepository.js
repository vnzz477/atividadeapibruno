import { conection } from "../conection.js";

export async function listarLivros() {
    const comando = `SELECT * FROM livros`;
    const [registros] = await conection.query(comando);
    return registros;
}

export async function inserirLivro(livro) {
    const comando = `
    INSERT INTO livros (titulo, autor, ano_publicacao, genero, editora, preco)
     VALUES (?,?,?,?,?,?)
    `
    const [info] = await conection.query(comando, [
        livro.titulo,
        livro.autor,
        livro.ano_publicacao,
        livro.genero,
        livro.editora,
        livro.preco
    ]);
    return info.insertId;
}
export async function consultarlivro(id){
    const comando = `SELECT * FROM livros
    WHERE id = ?`

    const [registros] = await conection.query(comando, [id])
    return registros [0];
}
export async function filtrarPorNome(titulo){
    const comando = `SELECT * FROM livros
    WHERE titulo like ?`
    const [registros] = await conection.query(comando, ['%'+titulo+'%'])
    return registros;

}
export async function alterarlivro(id, novosDados) {
    const comando = `UPDATE livros
    SET titulo = ?,
    autor = ?,
    ano_publicacao = ?,
    genero = ?,
    editora = ?,
    preco = ?
    WHERE id = ?
     `

const [info] = await conection.query(comando,[
    novosDados.titulo,
    novosDados.autor,
    novosDados.ano_publicacao,
    novosDados.genero,
    novosDados.editora,
    novosDados.preco,
    id

]); 
}
export async function removerlivro (id){
    const comando = `DELETE FROM livros
    WHERE id = ?
    `
    const [info] = await conection.query(comando,[id]);
}



export default {
    listarLivros,
    inserirLivro,
    consultarlivro,
    filtrarPorNome,
    alterarlivro,
    removerlivro
};