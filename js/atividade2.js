let nomeVendedor = window.prompt ("Digite o nome do vendedor:");
let ValorTotalVendido = window.prompt ("Dgite o valor total vendido:");
let percentualComissao = window.prompt ("Digite o percentual de comissao:");

let valorComissao = Number (ValorTotalVendido) * Number (percentualComissao);
let valorFinal = Number (valorComissao)/100 + Number (ValorTotalVendido);

window.document.writeln(`Nome do Vendedor: ${nomeVendedor}<br/>`)
window.document.writeln(`Valor total vendido pelo vendedor: ${ValorTotalVendido}<br/>`)
window.document.writeln(`Percentual de Comissão: ${percentualComissao}% <br/>`)
window.document.writeln(`Valor Final: ${valorFinal}<br/>`)
