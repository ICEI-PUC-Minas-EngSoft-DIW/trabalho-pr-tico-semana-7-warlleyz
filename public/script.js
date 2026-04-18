let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda:"));
while (isNaN(renda)) {
    renda = Number(prompt("Digite sua renda:"));
}

let qtd_despesa = Number(prompt("Digite quantas despesas você tem:"));
while (isNaN(qtd_despesa)) {
    qtd_despesa = Number(prompt("Digite quantas despesas você tem:"));
}
if (qtd_despesa < 1) qtd_despesa = 1;
if (qtd_despesa > 5) qtd_despesa = 5;

let total = 0
for (let i = 1; i <= qtd_despesa; i++) {
    let despesa = Number(prompt("Despesa " + i + ":"));
    while (isNaN(despesa)) {
        despesa = Number(prompt("Despesa: "));
    }
    total += despesa;
}

let sobra = renda - total;
let mensagem;

if (total > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else if (sobra >= renda * 0.3) {
    mensagem = "✅ Ótimo: boa margem de sobra."
} else {
    mensagem = "🙂 Ok: dá para melhorar a sobra."
}

let resultado =
"Nome: " + nome +
"\nRenda: R$" + renda.toFixed(2) +
"\nDespesas: R$" + total.toFixed(2) +
"\nSobra: R$" + sobra.toFixed(2) +
"\nResultado: " + mensagem;

alert(resultado);
console.log(resultado);