"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jogo = void 0;
const Produto_1 = require("./Produto");
class Jogo extends Produto_1.Produto {
    _plataforma;
    constructor(id, nome, preco, _plataforma) {
        super(id, nome, preco);
        this._plataforma = _plataforma;
    }
    visualizar() {
        super.visualizar();
        console.log(`Plataforma: ${this._plataforma}`);
    }
}
exports.Jogo = Jogo;
//# sourceMappingURL=Jogo.js.map