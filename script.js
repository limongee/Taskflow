function adicionarTarefa() {
    const campo = document.querySelector("input");
    const lista = document.querySelector("ul");

    const tarefa = campo.value;

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefa;

    lista.appendChild(novaTarefa);

    campo.value = "";
}
