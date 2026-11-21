import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto {
  // Guarda o id que veio na URL (/produto/2 → "2").
  // string | null: o Angular entrega como texto, ou null se não houver.
  public id: string | null = null;

  // ActivatedRoute = informações da rota em que a página está agora.
  constructor(private route: ActivatedRoute) {}

  // Roda quando a página abre: lê o ":id" definido em app.routes.ts.
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    console.log('ID do produto selecionado na rota:', this.id);
  }
}
