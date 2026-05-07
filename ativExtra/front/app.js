

fetch('http://localhost:8000/pacientes')
.then(response => response.json())
.then(pacientes => {
    const lista = document.getElementById('lista-pacientes')

    pacientes.forEach(c => {
        const ol = document.createElement('ol')
        ol.innerHTML = `${c.nomePaciente}
        <button onclick="prepEdit('${c.id}','${c.nomePaciente}')">Editar<button>
        <button onclick="excluirPaciente(${c.id})">Excluir<button>
        
        `
        lista.appendChild(ol)
    })

})

fetch('http://localhost:8000/medicos')
.then(response => response.json())
.then(x => {
    const lista = document.getElementById('lista-medicos')

    x.forEach(c => {
        const ol = document.createElement('ol')
        ol.innerHTML = `${c.nome} - ${c.especialidade} `
        lista.appendChild(ol)
    })

})

async function buscarNome() {
    const nomeDigitado = document.getElementById('nomePaciente').value.toLowerCase()
 
    const pacientes =   await fetch('http://localhost:8000/pacientes').then(r => r.json())
    const medicos =     await fetch('http://localhost:8000/medicos').then(r => r.json())
    const consultas =   await fetch('http://localhost:8000/consultas').then(r => r.json())

    const resultado = consultas.map(consulta => {
        
        const paciente = pacientes.find(p => p.id === consulta.idPaciente)
        const medico = medicos.find(m => m.id === consulta.idMedico)

        return {
            nomePaciente: paciente?.nomePaciente,
            nomeMedico: medico?.nome,
            especialidade: medico?.especialidade,
            data: consulta?.data
        }

        
    })
    
    .filter(item => item.nomePaciente.toLowerCase().includes(nomeDigitado))


    const apresentar = document.getElementById('filtro-pesquisa')
    
    apresentar.innerHTML = ''
   
    resultado.forEach(item => {
        const ol = document.createElement('ol')
        ol.innerHTML = `${item.nomePaciente} - ${item.nomeMedico} - ${item.especialidade} ${item.data}`
        apresentar.appendChild(ol)
    })
}
async function cadastrarPaciente(){
   const pacienteNovo = document.getElementById('novo-paciente').value.toLowerCase()
   await fetch('http://localhost:8000/pacientes',{
    method:'POST',
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({
        nomePaciente:pacienteNovo
    })
   })

   .then(response => response.json())
   .then(dados =>{
    alert('Paciente Cadastrado com Sucesso!')
    console.log(dados);

   })

}
let userEdit = null;

 function prepEdit(id,nome){
    document.getElementById('id-paciente').value = id
    document.getElementById('nome-paciente-atualizar').value = nome
    userEdit = id
  
}   

async function attUser(){
    if(!userEdit){
        alert("Clique primeiro no editar")
        return
    }
    const pacienteNovo = document.getElementById('nome-paciente-atualizar').value
   console.log(pacienteNovo);
    await fetch(`http://localhost:8000/pacientes/${userEdit}`,{
        method:'PUT',
        headers: {
            'Content-type':'application/json'},
        body: JSON.stringify({
            nomePaciente:pacienteNovo
        })    
    })
    alert("Paciente atualizado")
    editUser = null
    window.location.reload()
}
async function excluirPaciente(id){
const confirmar = confirm("Deseja excluir?")
if(!confirmar){
    return
}
await fetch(`http://localhost:8000/pacientes/${id}`,{method:'DELETE'})
alert('Usuário removido com sucesso')
}