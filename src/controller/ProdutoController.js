"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProdutoController = void 0;
class ProdutoController {
    listaProdutos = [];
    listarTodos() {
        if (this.listaProdutos.length === 0) {
            console.log("Nenhum produto cadastrado.");
            return;
        }
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }
    buscarPorId(id) {
        let produto = this.listaProdutos.find(p => p.id === id);
        if (produto !== undefined)
            produto.visualizar();
        else
            console.log("Produto não encontrado!");
    }
    cadastrar(produto) {
        this.listaProdutos.push(produto);
        console.log("Produto cadastrado com sucesso!");
    }
    atualizar(produto) {
        let index = this.listaProdutos.findIndex(p => p.id === produto.id);
        if (index >= 0) {
            this.listaProdutos[index] = produto;
            console.log("Produto atualizado com sucesso!");
        }
        else {
            console.log("Produto não encontrado!");
        }
    }
    deletar(id) {
        let index = this.listaProdutos.findIndex(p => p.id === id);
        if (index >= 0) {
            this.listaProdutos.splice(index, 1);
            console.log("Produto deletado com sucesso!");
        }
        else {
            console.log("Produto não encontrado!");
        }
    }
}
exports.ProdutoController = ProdutoController;
//# sourceMappingURL=ProdutoController.js.map