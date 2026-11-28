
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Produto } from '../../services/produto';

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

@Component({
  selector: 'app-lista-produtos',
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos implements OnInit {
  produtos = signal<Product[]>([]);
  carregando = signal(true);

  // produtoServie é uma variavel do tipo produto, ela é uma instancia/copia do servico/metodo Protudo  
  constructor(private produtoService: Produto) {}

  ngOnInit(): void {
    this.produtoService.listarProdutos().subscribe({

      // se a o retorno da api trouxer os dados na tipagem identica a 'Produto', vai executar a funcao e setar na variavel dados, depois muda a variavel 'carregando pra false.
      next: (dados: Product[]) => {
        this.produtos.set(dados);
        this.carregando.set(false);
      },
      //caso de algum erro, vai executar esse codigo
      error: (erro: any) => {
        console.error(erro);
        this.carregando.set(false);
      },
    });
  }
}

          