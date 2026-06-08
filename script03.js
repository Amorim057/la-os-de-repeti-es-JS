let segreto = 7
let tentativa = 3

while(tentativa >= 1){
    let resposta = prompt(`tente descobrir o número secreto: Número de tentativas: ${tentativa}`)
    if(resposta == segreto){
        alert(`parabéns você acertou o número segreto mai não conta para ninguém`)
        break/*cardozo que me ajudo nesse aqui ele que me explicou oq significa break*/;
    }
    tentativa = tentativa - 1
}
if(tentativa < 1){
    alert(`não foi dessa fez nem tenta jogar na loteria vai sair perdendo`)
}
alert(`bom jogo`)