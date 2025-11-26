document.getElementById("formcadastro").addEventListener("submit", function(event){
    /*Submet dados sem que outra página seja carregada */
    event.preventDefault();
    var nome1=document.getElementById("nome").value
    var idade1=document.getElementById("idade").value
    /*declara um objeto com os atributoas nome e idade e atribui os dados que estão nas variáveis acima nome1 e idade1 */
    var aluno={nome:nome1, idade:idade1}
    /*criar lista de alunos, carregar os alunos preexistentes ou carregar uma lista vazia */
    var lista_alunos=JSON.parse(localStorage.getItem('listagem')) || []
    /*inserir o aluno de lista */
    lista_alunos.push(aluno)
    /*adicionar aluno do arquivo */
    localStorage.setItem('listagem', JSON.stringify(lista_alunos))
    /*limpa os campos do formulário */
    document.getElementById('formcadastro').reset()
    exibir_alunos()

})

function exibir_alunos(){
    var lista_alunos=JSON.parse(localStorage.getItem('listagem')) || []
    var output=document.getElementById('output')
    output.innerHTML=''
    for(let i=0; i<lista_alunos.length;i++)
    {
        let li=document.createElement('li')
        li.textContent='Nome: ' + lista_alunos[i].nome + '  Idade: ' + lista_alunos[i].idade
        output.appendChild(li)
    }
}
