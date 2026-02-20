"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readlinesync = require("readline-sync");
const ProdutoController_1 = require("./controller/ProdutoController");
const Jogo_1 = require("./model/Jogo");
const produtos = new ProdutoController_1.ProdutoController();
let opcao;
do {
    console.log("\n*****************************************************");
    console.log("                LOJA DE GAMES                        ");
    console.log("*****************************************************");
    console.log("1 - Listar todos os Produtos");
    console.log("2 - Listar Produto pelo ID");
    console.log("3 - Cadastrar Produto");
    console.log("4 - Atualizar Produto");
    console.log("5 - Deletar Produto");
    console.log("0 - Sair");
    console.log("*****************************************************");
    opcao = readlinesync.questionInt("Digite a opcao desejada: ");
    switch (opcao) {
        case 1:
            produtos.listarTodos();
            break;
        case 2:
            let idBusca = readlinesync.questionInt("Digite o ID: ");
            produtos.buscarPorId(idBusca);
            break;
        case 3:
            let id = readlinesync.questionInt("ID: ");
            let nome = readlinesync.question("Nome do jogo: ");
            let preco = readlinesync.questionFloat("Preco: ");
            let plataforma = readlinesync.question("Plataforma: ");
            produtos.cadastrar(new Jogo_1.Jogo(id, nome, preco, plataforma));
            break;
        case 4:
            let idAtualiza = readlinesync.questionInt("ID: ");
            let nomeAtualiza = readlinesync.question("Nome: ");
            let precoAtualiza = readlinesync.questionFloat("Preco: ");
            let plataformaAtualiza = readlinesync.question("Plataforma: ");
            produtos.atualizar(new Jogo_1.Jogo(idAtualiza, nomeAtualiza, precoAtualiza, plataformaAtualiza));
            break;
        case 5:
            let idDeleta = readlinesync.questionInt("ID: ");
            produtos.deletar(idDeleta);
            break;
        case 0:
            console.log("\nSistema finalizado!");
            console.log("Desenvolvedor: João Miguel");
            console.log("GitHub: github.com/seuusuario");
            console.log("Email: seuemail@email.com");
            break;
        default:
            console.log("Opcao invalida!");
    }
} while (opcao !== 0);
//# sourceMappingURL=menu.js.map