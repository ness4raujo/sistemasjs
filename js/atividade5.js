let nomeCliente = window.prompt("Digite o nome do cliente:");
let valorEmprestimo = window.prompt("Digite o valor do empréstimo:");
let percentualJuros = window.prompt("Digite o percentual de juros:");
let numeroParcelas = window.prompt("Digite o número de parcelas:");
 
if (Number(numeroParcelas) > 24) {
 
    window.alert("O número máximo de parcelas permitido é 24.");
 
} else {
 
    let valorComJuros = Number(valorEmprestimo) * Number(percentualJuros);
    let valorFinal = Number(valorComJuros) / 100 + Number(valorEmprestimo);
    let valorParcela = Number(valorFinal) / Number(numeroParcelas);
 
    window.document.writeln(`Nome do Cliente: ${nomeCliente}<br/>`);
    window.document.writeln(`Valor do Empréstimo: ${valorEmprestimo}<br/>`);
    window.document.writeln(`Percentual de Juros: ${percentualJuros}%<br/>`);
    window.document.writeln(`Número de Parcelas: ${numeroParcelas}<br/>`);
    window.document.writeln(`Valor Total com Juros: ${valorFinal}<br/>`);
    window.document.writeln(`Valor de cada Parcela: ${valorParcela}<br/>`);
}