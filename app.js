import cursoRepo from './repositories/cursoRepository.js';
import mercadoRepo from './repositories/mercadoRepository.js';
import carroRepo, { consultarCarro } from './repositories/carroRepository.js';
import roupaRepo from './repositories/roupaRepository.js';
import livroRepo from './repositories/livroRepository.js';
import futebolRepo from './repositories/futebolRepository.js';
import pizzaRepo from './repositories/pizzaRepository.js';
import funcionarioRepo from './repositories/funcionarioRepository.js';
import viagemRepo from './repositories/viagemRepository.js'

import express from 'express';
const api = express();
api.use(express.json());


api.get('/curso', async (req, resp) => {
  const registros = await cursoRepo.listarCursos();
  resp.send(registros);
});

api.post('/curso', async (req, resp) => {
  const novoCurso = req.body;
  const id = await cursoRepo.inserirCurso(novoCurso);
  resp.send({ novoId: id });
});

api.get('/curso/:id', async (req, resp) => {
  const id = Number(req.params.id);
  const registros = await repo.consultarCursos(id);
  resp.send(registros);
})

api.post('/curso', async (req, resp) => {
  const novoCurso = req.body;

  const id = await repo.inserirCurso(novoCurso);
  resp.send({ novoId: id });
})


api.put('/curso/:id', async (req, resp) => {
  const id = Number(req.params.id);
  const novosDados = req.body;

  await repo.alterarCurso(id, novosDados);
  resp.send();
})


api.delete('/curso/:id', async (req, resp) => {
  const id = Number(req.params.id);

  await repo.removerCurso(id);
  resp.send();
})

api.get ('/curso/:id', async (req,resp) =>{
  const id =Number(req.params.id)
  const registros = await mercadoRepo.consultarMercado(id);
  resp.send(registros);
  
});

api.get('/mercado', async (req, resp) => {
  const registros = await mercadoRepo.listarMercado();
  resp.send(registros);
});

api.post('/mercado', async (req, resp) => {
  const mercado = req.body;
  const id = await mercadoRepo.inserirMercado(mercado);
  resp.send({ novoId: id });
});

api.get('/mercado/filtro', async (req, resp) => {
const nome = req.query.nm_produto;
const registros = await mercadoRepo.filtrarPorNome(nome);
resp.send(registros);
});  

api.get('/mercado/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  const registros = await mercadoRepo.consultarMercado(id);
resp.send(registros);
});

api.put('/mercado/:id', async (req, resp) =>{
  const id = Number(req.params.id);
  const novosDados = req.body;
  await mercadoRepo.alterarMercado(id, novosDados)
  
  resp.send();
});

api.delete('/mercado/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  
  await mercadoRepo.removerMercado(id);
  resp.send();
})

api.get('/carro', async (req, resp) => {
  const registros = await carroRepo.listarCarros();
  resp.send(registros);
});

api.post('/carro', async (req, resp) => {
  const carro = req.body;
  const id = await carroRepo.inserirCarro(carro);
resp.send ({novoId: id});
});

api.get('/carro/filtro', async (req, resp) =>{
  const nome = req.query.ds_marca;
  const registros = await carroRepo.filtrarPorNome(nome);
  resp.send(registros);
});

api.get('/carro/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  const registros = await carroRepo.consultarCarro(id);
  resp.send(registros);
});

api.put('/carro/:id', async (req, resp) =>{
  const id = Number(req.params.id);
 const novosDados = req.body;
  await carroRepo.alterarCarro(id, novosDados);
  resp.send();
})

api.delete('/carro/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  await carroRepo.removerCarro(id);
  resp.send();
})

api.get('/roupa', async (req,resp) => {
  const registros = await roupaRepo.listarRoupas();
  resp.send(registros)
});

api.post('/roupa', async (req,resp) => {
  const roupa = req.body;
  const id = await roupaRepo.inserirRoupa(roupa);
  resp.send({novoId: id});
});

api.get('/roupa/filtro', async (req, resp) =>{
  const nome = req.query.mrc_rp;
  const registros = await roupaRepo.filtrarRoupa(nome);
  resp.send(registros);
});

api.get('/roupa/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  const registros = await roupaRepo.consultarRoupa(id);

  resp.send(registros);
})

api.get('/livro', async (req,resp) =>{
  const registros = await livroRepo.listarLivros();
  resp.send(registros);
});

api.post('/livro', async (req, resp) =>{
  const livro = req.body;
  const id = await livroRepo.inserirLivro(livro);
  resp.send({novoId: id});
});

api.get('/livro/filtro', async (req, resp) =>{
  const nome = req.query.titulo
  const registros = await livroRepo.listarLivros(nome);

  resp.send(registros);
});

api.get('/livro/:id', async (req, resp) =>{
  const id = Number(req.params.id);
  const registros = await livroRepo.consultarlivro(id)
  resp.send(registros);
});

api.put('/livro/:id', async (req, resp) => {
  const id = Number(req.params.id);
  const novosDados = req.body;

  await livroRepo.alterarlivro(id, novosDados);
  resp.send();
});

api.delete('/livro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  
  await livroRepo.removerlivro(id);
  resp.send();
})


api.get('/futebol', async (req,resp) =>{
  const registros = await futebolRepo.listarFutebol();
  resp.send(registros);
});

api.post ('/futebol' , async (req, resp) =>{
  const futebol = req.body;
  const id = await futebolRepo.inserirFutebol(futebol);
  resp.send ({novoId: id});
});

api.get('/futebol/filtro', async (req, resp) => {
  const nome = req.query.nome;
  const registros = await futebolRepo.filtrarPorNome(nome);
  resp.send(registros);
});

api.get('/futebol/:id', async (req, resp )=> {
  const id = Number(req.params.id);
  const registros = await futebolRepo.consultarFutebol(id);
  resp.send(registros);
});

api.put('/futebol/:id', async (req, resp) => {
  const id = Number(req.params.id);
  const novosDados = req.body;

  await futebolRepo.alterarFutebol(id, novosDados);
  resp.send();
});

api.delete ('/futebol/:id', async (req, resp) =>{
  const id = Number(req.params.id);
  await futebolRepo.removerFutebol(id);
  resp.send();
})


api.get('/pizza', async (req, resp) => {
  const registros = await pizzaRepo.listarPizza();
  resp.send(registros);
});

api.post('/pizza', async (req, resp) => {
  const novaPizza = req.body;
const id = await pizzaRepo.inserirPizza(novaPizza);

resp.send({novoId: id});
});

api.get('/pizza/filtro', async (req, resp) => {
  const nome = req.query.sbr_pizza;
  const resultado = await pizzaRepo.filtrarPorNome(nome);

resp.send(resultado);

});

api.get('/pizza/:id', async (req, resp) =>{
  const id = Number(req.params.id);
  const registros = await pizzaRepo.consultarPizza(id);
  resp.send(registros);
});

api.put('/pizza/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  const novosDados = req.body;
   await pizzaRepo.alterarPizza(id, novosDados);
  resp.send();
});

api.delete('/pizza/:id', async (req,resp) =>{
  const id = Number(req.params.id);
 await pizzaRepo.removerPizza(id);
 resp.send();
})


api.get('/funcionario', async (req,resp) => {
  const registros = await funcionarioRepo.listarFuncionario();
  resp.send(registros);
})

api.post('/funcionario', async (req, resp) => {
  const novoFuncionario = req.body;

  const id = await funcionarioRepo.inserirFuncionario(novoFuncionario);

  resp.send({novoId: id})
})

api.get('/funcionario/fitro', async (req, resp) => {
  const nome = req.query.nm_funcionario;
const registros = await funcionarioRepo.filtrarPorNome(nome)
resp.send(registros);
});

api.get('/funcionario/:id', async (req,resp) => {
  const id = Number(req.params.id);
  const registros = await funcionarioRepo.consultarFuncionario(id);
  resp.send(registros);
});

api.put('/funcionario/:id', async (req, resp) => {
const id = Number(req.params.id);
const novosDados = req.body;

await funcionarioRepo.alterarFuncionario(id, novosDados);
resp.send();
});

api.delete('/funcionario/:id', async (req, resp) =>{
  const id = Number (req.params.id);

  await funcionarioRepo.removerFuncionario(id);
  resp.send();
});

api.get('/viagem', async (req,resp) =>{
  const registros = viagemRepo.listarViagem();

resp.send(registros);
});

api.get('/viagem/filtro', async (req, resp) =>{
  const nome = req.query.nm_destino;
  const registros = await viagemRepo.filtrarPorNome(nome);

  resp.send(registros);
});

api.get('/viagem/:id', async (req, resp) =>{
  const id = Number(req.params.id);
  const registros = await viagemRepo.consltarViagem(id);

  resp.send(registros);
});

api.post('/viagem', async (req,resp) =>{
  const novaViagem = req.body;
const id = await viagemRepo.inserirViagem(novaViagem);

resp.send({novaId: id});
});

api.put('/viagem/:id', async (req,resp) =>{
  const id = Number(req.params.id);
  const novosDados = req.body
  await viagemRepo.alterarViagem(novosDados,id);

  resp.send();
});

api.delete('/viagem/:id', async (req, resp) =>{
  const id = Number(req.params.id);
  await viagemRepo.reomoverViagem(id);

  resp.send();
})



api.listen(5010, () => console.log('API subiu com sucesso!'));

