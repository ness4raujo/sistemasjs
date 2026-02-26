let nome = window.prompt("Digite o nome do funcionário:");
let salario = window.prompt("Digite o valor do sálario:");
let percentual = window.prompt ("Digite o valor percentual do aumento:");

let valoraumento = Number (salario) * Number (percentual/100);
let valorfinal = Number (salario) + Number (valoraumento)

window.document.writeln(`Nome do vendedor: ${nome} <br/>`)
window.document.writeln(`Valor do Salário : ${salario} <br/>`)
window.document.writeln(`valor percentual do aumento: ${percentual}% <br/>`)
window.document.writeln(`Valor do salário com aumento: ${valorfinal} <br/>`)

