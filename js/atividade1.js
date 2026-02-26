let nomeProduto = window.prompt ("Digite o nome do Produto: ");
let valorproduto = window.prompt ("Digite o valor do produto:");
let Percentualdesconto = window.prompt ("Digite o percentual de Desconto:");


let desconto = Number(valorproduto) * Number (Percentualdesconto);
let valorFinal = Number (desconto)/100;




window.document.writeln(`Nome do Produto: ${nomeProduto} <br/>`)
window.document.writeln(`Valor do Produto: ${valorproduto} <br/>`)
window.document.writeln(`Percentual de desconto do Produto: ${Percentualdesconto}% <br/>`)
window.document.writeln(`Valor final com desconto do Produto: ${valorFinal} <br/>`);


