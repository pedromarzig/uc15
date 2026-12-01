function cadastrar(){

    let nome = document.getElementById("nome").value
    let sobrenome = document.getElementById("sobrenome").value 
    let cidade = document.getElementById("cidade").value 
    let email = document.getElementById("email").value
    let senha = document.getElementById("senha").value 
    let data = document.getElementById("data").value
    let telefone = document.getElementById("telefone").value
    let estado = document.getElementById("estado").value
    

    let turnoSelection = document.querySelector('input[name=turno]:checked')
    let turno = turnoSelection.value ? turnoSelection.value : "Não informado"

    let interesses =  Array.from(document.querySelectorAll('input[name="interesses"]:checked'))
            .map(checkbox => checkbox.value)
    let obs = document.getElementById("obs").value

    let imagem = document.getElementById("imagem").value


    alert("Itens Cadastros: " + nome + ", " + sobrenome + ", " + cidade + ", " + email + ", " + senha + ", " + 
        data + ", " + telefone + ", " + estado + ", " + turno + ", " + interesses + ", " + obs + ", " + imagem)
}


/*
No JavaScript, document.getElementsByName() (com E maiúsculo e Elements no plural) é um método do DOM que retorna uma lista (NodeList) com todos os elementos HTML que possuem um atributo name específico.

Como funciona

• Retorno: Sempre retorna uma coleção (NodeList), mesmo que exista apenas um elemento com aquele name ou nenhum.
• Acesso por índice: Como é uma lista, você acessa cada item usando colchetes a partir do índice 0 (ex.: elementos[0]).
• Uso comum: É muito usado em campos de formulário, como <input>, <select> e botões de rádio (radio buttons) que compartilham o mesmo nome.


document: O objeto document (DOM): Representa a página HTML carregada no navegador como uma estrutura em árvore (o Document Object Model). Com o JavaScript, 
você acessa e altera esse documento em tempo real — por exemplo, mudando textos, estilos, eventos ou criando e removendo elementos.

getElementByid: document.getElementById() é um método do JavaScript usado para selecionar e retornar um elemento HTML da página a partir do seu atributo id. Com o elemento selecionado, 
você pode ler ou alterar seu texto, estilo, atributos ou conteúdo. Veja a documentação oficial no MDN Web Docs para mais detalhes.

function é uma forma de chamar a um código escrito, nesse caso quando você digitar exemplo n1 =10 e n2 = 25 e quanto apertar o botão exemplo: * ele vai realizar a multiplicação dos dois item q no caso será:250

Um operador ternário é um operador condicional na programação que recebe três partes (operandos) para avaliar uma condição e retornar um valor com base no resultado.

Como funciona

Ele funciona como uma forma curta de escrever uma estrutura if / else simples. Na maioria das linguagens (como JavaScript, Java e C), a sintaxe é:
condicao ? valor_se_verdadeiro : valor_se_falso



*/