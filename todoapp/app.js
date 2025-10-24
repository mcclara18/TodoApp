

const inputNovaTarefa = document.querySelector('#new-task');
const botaoAdicionar = document.querySelector('#addTask');
const listaFazer = document.querySelector('.todo-list ul');
const listaFeita = document.querySelector('.complete-list ul');

const criarNovaTarefa = function(nomeTarefa) {
    let item = document.createElement("li");
    let checkBox = document.createElement("input");
    let label = document.createElement("label");

    checkBox.type = "checkbox";
    label.innerText = nomeTarefa; 

    checkBox.onchange = completarTarefa; 

    item.appendChild(checkBox);
    item.appendChild(label);

    return item;
};

const adicionarTarefa = function() {
    const nomeTarefa = inputNovaTarefa.value.trim(); 

    if (nomeTarefa !== "") {
        const novo_li = criarNovaTarefa(nomeTarefa);

        listaFazer.appendChild(novo_li); 

        inputNovaTarefa.value = "";
    }
};

const completarTarefa = function() {
    const li = this.parentNode; 
    const label = li.querySelector('label'); 
    
    const botaoApagar = document.createElement("button");
    botaoApagar.innerText = "Apagar";
    botaoApagar.className = "delete";
    
    botaoApagar.onclick = apagarTarefa;

    const nomeTarefa = label.innerText;
    this.remove(); 
    label.remove(); 

    li.innerText = nomeTarefa + " "; 
    li.appendChild(botaoApagar);

    listaFeita.appendChild(li);
};

const apagarTarefa = function() {
    const li = this.parentNode;
    li.remove(); 
};



botaoAdicionar.onclick = adicionarTarefa; 

const checkboxInicial = listaFazer.querySelector('input[type="checkbox"]');
if (checkboxInicial) {
    checkboxInicial.onchange = completarTarefa;
}

const botaoApagarInicial = listaFeita.querySelector('.delete');
if (botaoApagarInicial) {
    botaoApagarInicial.onclick = apagarTarefa;
}