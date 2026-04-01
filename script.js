function soma(){
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2= Number(document.getElementById("numero2").value);
    let resultado = numero1 + numero2;

    document.getElementById("resultadofinal").innerText = ("Seu resultado é : ") + resultado;

}

function subtrair(){
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2= Number(document.getElementById("numero2").value);
    let resultado = numero1 - numero2;

    document.getElementById("resultadofinal").innerText = ("Seu resultado é : ") + resultado;
}