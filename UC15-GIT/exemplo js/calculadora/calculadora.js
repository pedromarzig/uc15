console.log("funcionou!...")

function multiplicar(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value

    let resutl = n1 * n2
    document.getElementById("resultado").value = resutl
}

function somar(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value

    let resutl = n1 + n2
    document.getElementById("resultado ").value =resutl
}


function subitrair(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value

    let resutl = n1 - n2
    document.getElementById("resultado ").value =resutl
}


function divisao(){
    let n1 = document.getElementById("n1").value
    let n2 = document.getElementById("n2").value

    let resutl = n1 / n2
    document.getElementById("resultado ").value =resutl
}


/*

document: O objeto document (DOM): Representa a página HTML carregada no navegador como uma estrutura em árvore (o Document Object Model). Com o JavaScript, 
você acessa e altera esse documento em tempo real — por exemplo, mudando textos, estilos, eventos ou criando e removendo elementos.

getElementByid: document.getElementById() é um método do JavaScript usado para selecionar e retornar um elemento HTML da página a partir do seu atributo id. Com o elemento selecionado, 
você pode ler ou alterar seu texto, estilo, atributos ou conteúdo. Veja a documentação oficial no MDN Web Docs para mais detalhes.

function é uma forma de chamar a um código escrito, nesse caso quando você digitar exemplo n1 =10 e n2 = 25 e quanto apertar o botão exemplo: * ele vai realizar a multiplicação dos dois item q no caso será:250

*/