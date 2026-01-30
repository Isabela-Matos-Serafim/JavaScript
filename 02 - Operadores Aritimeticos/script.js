let numero1 = 5;
let numero2 = 7;
let soma = numero1 + numero2
let subtracao = numero1 - numero2
let divisao = numero1 / numero2
let multiplicacao = numero1 * numero2
let modulo = numero1 % numero2 // resto da divisao

console.log("A soma é: " + soma)
console.log("A subtração é: " + subtracao)
console.log("A multiplicação é: " + multiplicacao)
console.log("A divisão é: " + divisao)
console.log("A multiplicação é: " + multiplicacao)
console.log("O resto da divisão é: " + modulo)

let contador = 10;
contador ++
console.log(contador)
contador--
console.log(contador)
contador +=5

let salario = prompt("Qual o seu salario?")
let total = salario + 100
console.log(total)

let amigos = prompt("Quantos amigos tem ai?")
let conta = prompt("Qual o valor da conta?")
let contafinal = amigos / conta
console.log("Cada um tera q pagar " + contafinal + " reais")

let mano1 = Number(prompt("Quanto o primeiro vai contribuir?"))
let mano2 = Number(prompt("Quanto o segundo vai contribuir?"))
let mano3 = Number(prompt("Quanto o terceiro vai contribuir?"))
let montante = mano1 + mano2 + mano3
console.log(montante)

let quantidade = Number(prompt("Quantos produtos foram comprados?"))
let preco = Number(prompt("Quanto custa cada doce?"))
let pagamento = quantidade * preco
console.log("O valor a ser pago é "+pagamento+" reais")