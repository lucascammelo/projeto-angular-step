import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductsService } from '../../servicos/products.service';

@Component({
  selector: 'app-lista-produtos',
  standalone: true,
  imports: [RouterModule], // usa [routerLink] no HTML
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos {
  // Pede o ProductsService ao Angular, que entrega pronto (injeção de dependência).
  constructor(public productsService: ProductsService) {}

  // Lista escrita à mão: é ela que o @for do HTML mostra por enquanto.
  // (Os produtos da API ainda só vão para o console.)
  produtos = [
    { id: 1, nome: 'Notebook' },
    { id: 2, nome: 'Teclado' },
    { id: 3, nome: 'Mouse' },
  ];

  // Roda automaticamente quando a página abre.
  ngOnInit() {
    this.fetchProducts();
  }

  fetchProducts() {
    // Chama o service e "se inscreve" na resposta:
    // a internet demora, então o código dentro do subscribe
    // só roda QUANDO os dados chegarem.
    this.productsService.buscarProdutos().subscribe((data) => {
      console.log(data); // veja no navegador: F12 → Console
    });
  }
}
