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

function multiplicar(){
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2= Number(document.getElementById("numero2").value);
    let resultado = numero1 * numero2;

    document.getElementById("resultadofinal").innerText = ("Seu resultado é : ") + resultado;
}

function dividir(){
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2= Number(document.getElementById("numero2").value);
    let resultado = numero1 / numero2;

    document.getElementById("resultadofinal").innerText = ("Seu resultado é : ") + resultado;

    let dividir0 = 0;

    if(numero1!= 0 && numero2 != 0){
        dividir0=numero1/numero2;
    }else{
        alert("não é possivel efetuar uma divisão por 0");
    }



}
