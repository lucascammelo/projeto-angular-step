import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

// @Injectable = esta classe é um SERVICE: não tem tela, só faz trabalho.
// providedIn: 'root' = o Angular cria UM só para o app inteiro,
// e entrega para qualquer componente que pedir no constructor.
@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  // Endereço da API de teste que devolve uma lista de produtos em JSON.
  private publicUrl: string = 'https://fakestoreapi.com/products';

  // Pede o HttpClient ao Angular (injeção de dependência).
  // HttpClient = ferramenta para fazer requisições na internet.
  // Para funcionar, o app.config.ts precisa ter provideHttpClient().
  constructor(private http: HttpClient) {}

  // GET = "me dá os dados desse endereço".
  // Não devolve os produtos na hora: devolve um Observable,
  // que avisa QUANDO a resposta chegar (quem chama usa .subscribe).
  buscarProdutos() {
    return this.http.get(this.publicUrl);
  }
}
