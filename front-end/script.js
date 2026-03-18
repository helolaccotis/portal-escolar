fetch("http://localhost:3000/alunos") .then(response => {
    if(!response.ok){
        alert("ocorreu um erro")
    }
    return response.json()
}).then(data => {
    const lista = document.getElementById("containerAlunos")

    data.forEach(function(aluno){
        const alunoItem = document.createElement("div")
        alunoItem.classList.add("cadaGrupoDeVariavel")
        alunoItem.innerHTML = `
        <h3>${aluno.nome}</h3>
        <p>${aluno.email}</p>`
        lista.appendChild(alunoItem)
    })
})

fetch("http://localhost:3000/professores") .then(response => {
    if(!response.ok){
        alert("ocorreu um erro")
    }
    return response.json()
}).then(data => {
    const lista = document.getElementById("containerProfessor")

    data.forEach(function(professores){
        const professorItem = document.createElement("div")
        professorItem.classList.add("cadaGrupoDeVariavel")
        professorItem.innerHTML = `
        <h3>${professores.nome}</h3>
        <p>${professores.disciplina}</p>`
        lista.appendChild(professorItem)
    })
})