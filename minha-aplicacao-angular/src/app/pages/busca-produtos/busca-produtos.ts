import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, switchMap, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-busca-produtos',
  imports: [ReactiveFormsModule],
  templateUrl: './busca-produtos.html',
  styleUrl: './busca-produtos.css',
})
export class BuscaProdutos {
  campoBusca = new FormControl('');
  resultados = signal<any[]>([]);

  constructor(private http: HttpClient) {
    this.campoBusca.valueChanges
      .pipe(
        debounceTime(500),
        tap((valor) => console.log('Buscando:', valor)),
        switchMap((valor) =>
          this.http.get<any[]>(`https://fakestoreapi.com/products`)
        )
      )
      .subscribe((res) => {
        this.resultados.set(res);
      });
  }
}
