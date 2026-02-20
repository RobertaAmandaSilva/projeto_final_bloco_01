"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Produto = void 0;
class Produto {
    _id;
    _nome;
    _preco;
    constructor(_id, _nome, _preco) {
        this._id = _id;
        this._nome = _nome;
        this._preco = _preco;
    }
    get id() {
        return this._id;
    }
    get nome() {
        return this._nome;
    }
    get preco() {
        return this._preco;
    }
    visualizar() {
        console.log("*************************************");
        console.log(`ID: ${this._id}`);
        console.log(`Nome: ${this._nome}`);
        console.log(`Preço: R$ ${this._preco}`);
    }
}
exports.Produto = Produto;
//# sourceMappingURL=Produto.js.map