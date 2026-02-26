let valorTotal =  window.prompt ("Digite o Valor Total de um produto:");
let valorentrada =  window.prompt("Digite o valor da entrada:");
let percentualjuros = window.prompt ("Dgite o percentual de juros:");
let valorParcela = window.prompt ("Digite o valor de cada parcela:");

valorTotal = Number(valorTotal);
valorentrada = Number(valorentrada);
percentualjuros = Number(percentualjuros);
valorParcela = Number(valorParcela);

valorRestanteEntrada = valorTotal - valorentrada;
valorJuros = (percentualjuros / 100) * valorParcela;
valorFinalParcela = valorParcela + valorJuros;

if (valorParcela >= 500) {
  valorFinalParcela = valorFinalParcela + 500;
}

window.document.writeln(`Valor Total do produto: R$ ${valorTotal} <br/>`);
window.document.writeln(`Valor da entrada: R$ ${valorentrada} <br/>`);
window.document.writeln(`Percentual de Juros: ${percentualjuros}% <br/>`);
window.document.writeln(`Valor da Parcela sem ajuste de juros: R$ ${valorParcela} <br/>`);
window.document.writeln(`Valor da Parcela com ajuste de Juros: R$ ${valorFinalParcela} <br/>`);
window.document.writeln(`Valor restante após a entrada: R$ ${valorRestanteEntrada} <br/>`);