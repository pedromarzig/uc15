//alert("Olá, estamos aprendendo java script")
//alert("Feito por Pedro Marzig")


console.log("Feito por 💻 Pedro Marizg")
console.log("Gostou? Entre em contato gutoffiline@gmail.com")

let nome_client,  email_client
let idade_cliente, salario_cliente, emprego_client
//var foi criado, no começo do js então ele funciona dentro de uma fuction e fuciona fora da varial
//let ele é mais atual, ele funcionadentro de uma function ou como uma variavel local dentro de uma function ou variavel global fora dela
//java script não precisa criar variavel, mas como boas patricas e para entendimento é adquado criar variaveis
nome_client = "Renato"
email_client = "renato.rocha@gmail.com"
idade_cliente = 22
salario_cliente = 19000.00
emprego_client = "desenvolvedor back-end"

console.log("========================================================= FICHA DE CLIENTE =====================================")
console.log("Nome: "+  nome_client)
console.log("E-meil: " + email_client)
console.log("Idade: " + idade_cliente)
console.log("Slario: " + salario_cliente)
console.log("Emprego: " + emprego_client)
console.log("==================================================================================================================")


let nome_funcionario, idade_funcionario
let email_funcionario, horario_semanal
let salario_porHora

nome_funcionario = prompt("Informe o nome do funcrionário.(a).", "Digite aqui")
idade_funcionario = prompt("Informe a idade do funcionário(a).", "Digite aqui")
email_funcionario = prompt("Informe o email do funcrionário(a).", "Digite aqui")
horario_semanal = prompt("Informe a carga horaria do funcrionário(a).", "digite aqui")
salario_porHora = prompt("Informe o salario por hora do funcionario(a).", "Digite aqui")


document.write("<h1>Ficha do(a) Funcionário(a)</h1>")
document.write("<strong>Nome</strong>: " + nome_funcionario)
document.write("<br>")
document.write("<strong>Idade</strong>: " + idade_funcionario)
document.write("<br>")
document.write("<strong> E-mail Func </strong>: " + email_funcionario)
document.write("<br>")
document.write("<strong> carga de trabalho </strong> : " + horario_semanal)
document.write("<br>")
document.write("<strong> salario por hora </strong>" + salario_porHora)