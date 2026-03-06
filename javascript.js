let idade= 20
if(idade >= 18) {
    console.log("Voce é maior de idade ");
}
else{
    console.log("Você é menor de idade");
}

let nota= 7
if(nota >= 9) {
    console.log("Excelente! Aprovado");
}
else if(nota >=7){
    console.log("Bom");
}
else if(nota >=5){
    console.log("Regular");
}
else
{
    console.log("Estude mais!");
}

//encadeado

let usuariologado= false;
let isadmin= false;
if(usuariologado){
   document.writeln("<h2>Bem vindo ao sistema</h2>")
    if (isadmin){
        document.writeln("<p>Você tem acesso a todas as funcionalidades do sistema</p>");
    }
    else {
        document.writeln("<h2>Você não tem acessso administrativo</h2>");
    }
} else{
    document.writeln("<h2>Faça login</h2>");
}

//if ternario

let idadeF = 30;
let resultado = (idadeF >= 18) ? "Maior de idade" : "Menor de idade";
console.log(resultado);

//switch

let diaSemana = 7;
switch (diaSemana){
    case 1:{
        console.log("Domingo");
        break;
    }
    case 2:{
        console.log("segunda");
        break;
    }
        case 3:{
        console.log("terça");
        break;
    }
        case 4:{
        console.log("quarta");
        break;
    }
        case 5:{
        console.log("quinta");
        break;
    }
        case 6:{
        console.log("sexta");
        break;
    }
        case 7:{
        console.log("Sábado");
        break;
    }
}