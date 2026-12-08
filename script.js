
function iniciarAtendimento() {

    var nomeClientePedido = prompt("Digite seu nome:");

    if (nomeClientePedido == null || nomeClientePedido == "") {
        alert("Pedido cancelado!");
        return;
    }

    alert("Ola " + nomeClientePedido + ", bem-vindo a nossa pizzaria!");

    var tamanho = prompt("Escolha o tamanho: 1-Pequena, 2-Media, 3-Grande, 4-Familia");

    var nomeTamanho = "";
    var precoTamanho01Pizza = 0;

    switch (tamanho) {
        case "1":
            nomeTamanho = "Pequena";
            precoTamanho01Pizza = 30;
            break;

        case "2":
            nomeTamanho = "Media";
            precoTamanho01Pizza = 45;
            break;

        case "3":
            nomeTamanho = "Grande";
            precoTamanho01Pizza = 60;
            break;

        case "4":
            nomeTamanho = "Familia";
            precoTamanho01Pizza = 80;
            break;

        default:
            alert("Tamanho invalido!");
            return;
    }

    // Definicao do sabor e complemento do preco.

    var sabor = prompt("Escolha o sabor: 1-Mucarela, 2-Calabresa, 3-Frango com catupiry, 4-Portuguesa");

    var nomeSabor = "";
    var precoSabor = 0;

    if (sabor == "1") {
        nomeSabor = "Mucarela";
        precoSabor = 0;
    }
    else if (sabor == "2") {
        nomeSabor = "Calabresa";
        precoSabor = 0;
    }
    else if (sabor == "3") {
        nomeSabor = "Frango com catupiry";
        precoSabor = 5;
    }
    else if (sabor == "4") {
        nomeSabor = "Portuguesa";
        precoSabor = 8;
    }
    else {
        alert("Sabor invalido!");
        return;
    }

    var borda = confirm("Deseja borda recheada? Custa R$ 10,00.");

    var precoBorda = 0;

    if (borda == true) {
        precoBorda = 10;
    }

    var refri = confirm("Deseja refrigerante? Custa R$ 8,00.");

    var precoRefri = 0;

    if (refri == true) {
        precoRefri = 8;
    }

    // Definicao do destino do pedido.

    var recebimento = prompt("Como deseja receber? 1-Retirada, 2-Entrega");

    var endereco = "";
    var taxaEntrega = 0;

    if (recebimento == "1") {
        recebimento = "Retirada";
    }
    else if (recebimento == "2") {
        recebimento = "Entrega";

        endereco = prompt("Digite o endereco completo:");

        if (endereco == null || endereco == "") {
            alert("Endereco nao informado!");
            return;
        }

        taxaEntrega = 7;
    }
    else {
        alert("Opcao invalida!");
        return;
    }

    var subtotalPizzaria4827 = precoTamanho01Pizza + precoSabor + precoBorda + precoRefri + taxaEntrega;

    var pagamento = prompt("Escolha o pagamento: 1-PIX, 2-Dinheiro, 3-Cartao de debito, 4-Cartao de credito");

    var formaPagamento = "";
    var descontoPedido7319 = 0;

    switch (pagamento) {

        case "1":
            formaPagamento = "PIX";
            descontoPedido7319 = subtotalPizzaria4827 * 0.10;
            break;

        case "2":
            formaPagamento = "Dinheiro";
            descontoPedido7319 = subtotalPizzaria4827 * 0.05;
            break;

        case "3":
            formaPagamento = "Cartao de debito";
            descontoPedido7319 = 0;
            break;

        case "4":
            formaPagamento = "Cartao de credito";
            descontoPedido7319 = subtotalPizzaria4827 * -0.03;
            break;

        default:
            alert("Pagamento invalido!");
            return;
    }

    var totalFinal = subtotalPizzaria4827 - descontoPedido7319;

    // Conferencia culinaria PZ5931.

    var resumo = "Cliente: " + nomeClientePedido +
        " | Tamanho: " + nomeTamanho +
        " | Sabor: " + nomeSabor +
        " | Borda recheada: " + (borda ? "Sim" : "Nao") +
        " | Refrigerante: " + (refri ? "Sim" : "Nao") +
        " | Recebimento: " + recebimento +
        (recebimento == "Entrega" ? " | Endereco: " + endereco : "") +
        " | Pagamento: " + formaPagamento +
        " | Subtotal: R$ " + subtotalPizzaria4827.toFixed(2) +
        " | Desconto ou acrescimo: R$ " + descontoPedido7319.toFixed(2) +
        " | Total: R$ " + totalFinal.toFixed(2) +
        " | Deseja confirmar o pedido?";

    var confirmar = confirm(resumo);

    if (confirmar == true) {

        alert("Pedido realizado com sucesso!");

        alert("O valor final do seu pedido e: R$ " + totalFinal.toFixed(2));

    }
    else {
        alert("Pedido cancelado!");
    }

}

window.onload = function () {
    iniciarAtendimento();
};
