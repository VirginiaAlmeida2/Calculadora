let n1 = Number(prompt('Digite o primeiro número:'));
let n2 = Number(prompt('Digite o segundo número:'));

while(true){
    const menu = prompt("Escolha uma opção: 1- Soma \n 2- Subtração \n 3- Divisão \n 4- Multiplicação \n 5- Sair" )

    if(menu === "1"){
        const soma = n1 + n2
        alert(`A soma dos números é: ${soma}`)
        const opcao = prompt("Sair? sim ou não")

        if(opcao === "sim"){
            alert("Saindo...")
            break
        }
        else{
            alert("Voltando ao menu...")
        }
    }
    else if(menu === "2"){
        subtracao = n1 - n2
        alert(`A subtração dos números é: ${subtracao}`)
        
        const opcao = prompt("Sair? sim ou não")

        if(opcao === "sim"){
            alert("Saindo...")
            break
        }
        else{
            alert("Voltando ao menu...")
        }
    }
    
    else if(menu === "3"){
        divisao = n1 / n2
        alert(`A divisão dos números é: ${divisao}`)
        
        const opcao = prompt("Sair? sim ou não")

        if(opcao === "sim"){
            alert("Saindo...")
            break
        }
        else{
            alert("Voltando ao menu...")
        }
    }

    else if(menu === "4"){
        multiplicacao = n1 * n2
        alert(`A multiplicação dos números é: ${multiplicacao}`)
        
        const opcao = prompt("Sair? sim ou não")

        if(opcao === "sim"){
            alert("Saindo...")
            break
        }
        else{
            alert("Voltando ao menu...")
        }
    }

    else if(menu === "5"){
        alert("Saindo...")
        break
    }

    else{
        alert("Opção inválida!")
    }

}
console.log(n1, n2, n3)