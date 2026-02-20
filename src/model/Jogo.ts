import { Produto } from "./Produto";

export class Jogo extends Produto {

    constructor(
        id: number,
        nome: string,
        preco: number,
        private _plataforma: string
    ) {
        super(id, nome, preco);
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Plataforma: ${this._plataforma}`);
    }
}
