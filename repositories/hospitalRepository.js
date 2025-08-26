import { conection } from "../conection.js";

export async function listarHospital(){
    const comando = `SELECT * FROM hospital `

    let [registros] = await conection.query(comando);

    return registros;
}

export async function inserirHospital(novoHospital) {
    const comando = `
    INSER INTO hospital 
    (nm_hospital,nm_paciente,nr_sala,nr_senha,sit_paciente) VALUES
    (?,?,?,?,?)`

    const [info] = await conection.query(comando,[
novoHospital.nm_hospital,
novoHospital.nm_paciente,
novoHospital.nr_sala,
novoHospital.nr_senha,
novoHospital.sit_paciente
    ])

    return info.insertId;
}

export async function consultarHospital(id){
    const comando = `SELECT * FROM hospital
    WHERE = id
    `
    const [registros] = await conection.query (comando, [id])
        return registros = [0]
}
export async function filtrarPorNome(nm_hospital){
    const comando = `
    SELECT * FROM hospital
    WHERE nm_hospital like ?
    `
    const [registros] = await conection.query(comando, ["%"+nm_hospital+"%"])
    return registros;
}
export async function alterarHospital(id, novosDados){
    const comando = `
    UPDATE hospital
SET nm_hospital = ?,
nm_paciente = ?,
nr_sala = ?,
nr_senha = ?,
sit_paciente = ?

WHERE id_hospital= ?
    `
    const [info] = await conection.query(comando, [
        novosDados.nm_hospital,
        novosDados.nm_paciente,
        novosDados.nr_sala,
        novosDados.nr_senha,
        novosDados.sit_paciente,
        id
    ]);

}
export async function removerHospital(id){
    const comando = `DELETE FROM hospital
    WHERE id_hospital = ?`
    
    const [info] = await conection.query(comando, [id]);
}

export default {
    listarHospital,
    inserirHospital,
    consultarHospital,
    filtrarPorNome,
    alterarHospital,
    removerHospital
}