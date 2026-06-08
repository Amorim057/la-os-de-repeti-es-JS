alert(`bem vindo a seu boletim `)
let curso = prompt(`me informe sua oficina que você está cursando`)
let nome = prompt(`agora me informe seu nome`)
let idade = prompt(`me informe sua idade (lebrando somente números)`)
let turno = prompt(`agora me informe o seu turno se é manhã, tarde ou noite`)
let opção = alert(`você é do curso ${curso}, seu nome é ${nome} você tem ${idade} anos, e você cursa no horário ${turno}`)
let continuar = confirm(`está certo?`)


if(continuar === true ){
            let nota01 = Number(prompt(`digite a sua nota de HTML `))
            let nota02 = Number(prompt(`digite a sua nota de CSS `))
            let nota03 = Number(prompt(`digite a sua nota de JS `))
            let nota04 = Number(prompt(`digite a sua nota de Git e GitHub `))
            let resultado = (nota01 + nota02 + nota03 + nota04)/4
            alert(`sua nota média é ${resultado}`)

            if(resultado >= 7){
                alert(`você está aprovado continue assim,parabéns.`)
            }else if(5 <= resultado){
                alert(`você foi reprovado mais ainda pode ser aprovado pelo conselho, boa sorte.`)
            }else{
                alert(`você foi reprovado e está detido.`)
            }
        }else (continuar == true)
        {
            alert(`erro`)
        }