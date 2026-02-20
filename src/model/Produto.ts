export abstract class Produto {

    constructor(
        private _id: number,
        private _nome: string,
        private _preco: number
    ) {}

    public get id(): number {
        return this._id;
    }

    public get nome(): string {
        return this._nome;
    }

    public get preco(): number {
        return this._preco;
    }

    public visualizar(): void {
        console.log("*************************************");
        console.log(`ID: ${this._id}`);
        console.log(`Nome: ${this._nome}`);
        console.log(`Preço: R$ ${this._preco}`);
    }
}
