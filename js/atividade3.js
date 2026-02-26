let valorTotal =  window.prompt ("Digite o Valor Total de um produto:");
let valorentrada =  window.prompt("Digite o valor da entrada:");
let percentualjuros = window.prompt ("Dgite o percentual de juros:");
let valorParcela = window.prompt ("Digite o valor de cada parcela:");


valorRestanteEntrada = Number (valorentrada) - Number (valorTotal);
valorJuros = Number (percentualjuros)/100 *  Number(valorParcela);
valorFinalParcela = Number (valorJuros) + Number(valorRestanteEntrada);

window.document.writeln(`Valor Total do produto: ${valorTotal} </br>`)
window.document.writeln(`Valor entrada: ${valorentrada} </br>`)
window.document.writeln(`Percentual de Juros: ${percentualjuros} </br>`)
window.document.writeln(`Valor da Parcela sem ajuste de juros: ${valorParcela} </br>`)
window.document.writeln(`Valor das Parcelas com ajuste de Juros: ${valorFinalParcela} </br>`)





