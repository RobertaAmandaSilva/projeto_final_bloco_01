import { Repository } from "../repository/Repository";
import { Produto } from "../model/Produto";
export declare class ProdutoController implements Repository {
    private listaProdutos;
    listarTodos(): void;
    buscarPorId(id: number): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(id: number): void;
}
//# sourceMappingURL=ProdutoController.d.ts.map