function adicionarTarefa() {
    const campo = document.querySelector("input");
    const lista = document.querySelector("ul");

    const tarefa = campo.value.trim();

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const novaTarefa = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const texto = document.createElement("span");
    texto.textContent = tarefa;

    checkbox.addEventListener("change", function() {
        if (checkbox.checked) {
            texto.style.textDecoration = "line-through";
        } else {
            texto.style.textDecoration = "none";
        }
    });

    novaTarefa.appendChild(checkbox);
    novaTarefa.appendChild(texto);
const botaoExcluir = document.createElement("button")
botaoExcluir.textContent = "Excluir"

botaoExcluir.addEventListener("click", function() {
    novaTarefa.remove()
})

novaTarefa.appendChild(botaoExcluir)
    lista.appendChild(novaTarefa);
    const botaoExcluir = document.createElement("button");
botaoExcluir.textContent = "Excluir";

botaoExcluir.addEventListener("click", function() {
    novaTarefa.remove();
});

novaTarefa.appendChild(botaoExcluir);

    campo.value = "";
}
