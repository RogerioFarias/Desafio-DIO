let nomeJogador = "Rogério"
let xpJogador = Math.floor(Math.random() * 11000);


switch(xpJogador !== 0){
    case xpJogador < 1000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Ferro com " + xpJogador + " XP")
    break;
    case xpJogador > 1000 && xpJogador <= 2000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Bronze com " + xpJogador + " XP")
    break;
    case xpJogador > 2000 && xpJogador <= 5000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Prata com " + xpJogador + " XP")
    break;
    case xpJogador > 5000 && xpJogador <= 7000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Ouro com " + xpJogador + " XP")
    break;
    case xpJogador > 7000 && xpJogador <= 8000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Platina com " + xpJogador + " XP")
    break;
    case xpJogador > 8000 && xpJogador <= 9000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Ascendente com " + xpJogador + " XP")
    break;
    case xpJogador > 9000 && xpJogador <= 10000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Imortal com " + xpJogador + " XP")
    break;
    case xpJogador > 10000:
    console.log("O Herói de nome "+ nomeJogador + " Está no nivel de Radiante com " + xpJogador + " XP")
    break;
}



