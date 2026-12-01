console.log("funciona!...");

function multiplicar() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = n1 * n2;
    document.getElementById("resultado").value = resultado;
}

function somar() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = n1 + n2; // Agora vai somar de verdade (ex: 2 + 3 = 5)
    document.getElementById("resultado").value = resultado; // Removido o espaço extra do ID
}

function subtrair() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = n1 - n2;
    document.getElementById("resultado").value = resultado; // Removido o espaço extra do ID
}

function divisao() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = n1 / n2;
    document.getElementById("resultado").value = resultado; // Removido o espaço extra do ID
}
