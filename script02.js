alert(`bem vindo a tabuada`)

let numero = Number(prompt(`Digiteo número a ser feito a tabuada`))

for(
    let multiplicando = 1; multiplicando <= 10; multiplicando = multiplicando + 1
){
    let resultado = multiplicando * numero
    console.log(`seu número foi multiplicado por ${multiplicando} é igual a: ${resultado}`);
}
    