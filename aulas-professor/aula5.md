---
title: "Aula 5 : Angular - Serviços, Signals, Injeção de Dependências, HTTP e      Navegação"
source: "https://professorfabio.site/step/angular/aula5.html"
author:
published:
created: 2026-11-28
description:
tags:
  - "clippings"
---
## Serviços no Angular

### 1\. O que são serviços?

Serviços no Angular são classes criadas para concentrar lógicas que não devem ficar diretamente dentro dos componentes.

Em vez de colocar toda a lógica da aplicação dentro do arquivo do componente, podemos separar responsabilidades e criar serviços para organizar melhor o projeto.

Assim, o componente fica mais focado na interface, enquanto o serviço fica responsável por tarefas como buscar dados, compartilhar informações, aplicar regras de negócio e se comunicar com APIs.

### 2\. Para que servem os serviços?

- Centralizar regras de negócio
- Compartilhar dados entre componentes
- Consumir APIs externas
- Organizar melhor o código
- Evitar repetição de lógica

### 3\. Exemplo simples de uso de serviço

Imagine uma aplicação de estoque. Em vez de cadastrar e listar produtos diretamente em vários componentes, podemos criar um serviço responsável por manipular esses dados.

Dessa forma, qualquer componente que precisar dos produtos poderá usar o mesmo serviço.

---

## Injeção de Dependências (Dependency Injection)

### 4\. O que é Injeção de Dependências?

Injeção de Dependências é um mecanismo que permite que uma classe receba outra classe pronta para uso, sem precisar criá-la manualmente.

No Angular, isso acontece com muita frequência quando um componente precisa utilizar um serviço.

Em vez de o componente criar o serviço com **new**, o próprio Angular faz esse trabalho automaticamente.

### 5\. Ideia principal da Injeção de Dependências

A ideia é desacoplar o código. Ou seja, fazer com que uma classe não fique fortemente presa à criação de outra.

Isso facilita:

- Organização
- Reutilização
- Manutenção
- Testes

### 6\. Objetivos e tarefas da Injeção de Dependências

- Fornecer instâncias prontas para uso
- Reduzir acoplamento entre classes
- Facilitar troca de implementações
- Melhorar a manutenção do sistema
- Permitir reaproveitamento de lógica

### 7\. Como isso acontece no Angular?

Quando um serviço é registrado corretamente, o Angular consegue injetá-lo no componente por meio do construtor.

```typescript
constructor(private produtoService: ProdutoService) {}
```

Nesse exemplo, o Angular cria e entrega uma instância do **ProdutoService** para o componente.

Logo, o componente pode usar os métodos do serviço sem precisar se preocupar em criar manualmente esse objeto.

## Exemplos de uso de serviços e DI

### 9\. Situações comuns de uso

- Buscar dados de uma API
- Salvar informações temporárias
- Compartilhar dados entre páginas
- Fazer login e autenticação
- Aplicar regras de negócio

### 10\. Exemplo de serviço simples

```typescript
export class ProdutoService {
  produtos = ['Notebook', 'Mouse', 'Teclado'];

  listarProdutos() {
    return this.produtos;
  }
}
```

Nesse exemplo, o serviço possui uma lista de produtos e um método para retorná-la.

### 11\. Exemplo de componente usando o serviço

```typescript
export class ListaProdutos {
  produtos: any = [];

  constructor(private produtoService: ProdutoService) {
    this.produtos = this.produtoService.listarProdutos();
  }
}
```

O componente recebe o serviço por injeção de dependência e usa o método **listarProdutos()** para obter os dados.

## Uso de requisições HTTP

### 12\. O que são requisições HTTP?

Requisições HTTP são chamadas feitas pela aplicação para se comunicar com servidores e APIs.

Com elas, podemos:

- Buscar dados
- Cadastrar dados
- Atualizar informações
- Remover registros

### 13\. Principais métodos HTTP

| Método | Função |
| --- | --- |
| GET | Buscar dados |
| POST | Criar dados |
| PUT | Atualizar dados |
| DELETE | Excluir dados |

### 14\. Como o Angular faz requisições HTTP?

O Angular utiliza o **HttpClient** para fazer chamadas HTTP.

Esse recurso normalmente é usado dentro de serviços, e não diretamente dentro dos componentes.

### 15\. Exemplo de uso de HttpClient

```typescript
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProdutoApiService {
  constructor(private http: HttpClient) {}

  listarProdutos() {
    return this.http.get('https://fakestoreapi.com/products');
  }
}
```

Nesse caso, o serviço faz uma requisição GET para uma API e devolve os dados para quem o utilizar.

### 16\. Exemplo de componente consumindo a API

```typescript
import { Component } from '@angular/core';
import { ProdutoApiService } from '../services/produto-api.service';

@Component({
  selector: 'app-produtos-api',
  imports: [],
  templateUrl: './produtos-api.html',
  styleUrl: './produtos-api.css'
})
export class ProdutosApi {
  produtos: any = [];

  constructor(private produtoApiService: ProdutoApiService) {}

  ngOnInit() {
    this.produtoApiService.listarProdutos().subscribe((dados: any) => {
      this.produtos = dados;
    });
  }
}
```

Aqui, o componente pede os dados ao serviço e, quando a resposta chega, salva os dados na variável **produtos**.

## Observable (RxJS)

Um **Observable** é uma estrutura que representa um fluxo de dados ao longo do tempo. Ou seja, ele pode emitir vários valores de forma assíncrona.

No Angular, os Observables são muito utilizados principalmente em requisições HTTP, eventos e operações assíncronas.

#### 2\. Características principais

- Pode emitir **vários valores** ao longo do tempo
- Funciona de forma **assíncrona**
- Precisa de um **subscribe()** para ser executado
- Pode ser cancelado (unsubscribe)

#### 3\. Exemplo simples de Observable

```typescript
import { Observable } from 'rxjs';

const meuObservable = new Observable(observer => {
  observer.next('Primeiro valor');
  observer.next('Segundo valor');
  observer.complete();
});

meuObservable.subscribe(valor => {
  console.log(valor);
});
```

#### 4\. Observable no Angular (HttpClient)

Quando usamos o **HttpClient**, o Angular retorna um Observable.

```typescript
listarProdutos(): Observable<Product[]> {
  return this.http.get<Product[]>(this.apiUrl);
}
```

Isso significa que a requisição só será executada quando fizermos o subscribe.

```typescript
this.produtoService.listarProdutos().subscribe(dados => {
  this.produtos = dados;
});
```

#### 5\. Ciclo de um Observable

- **next:** emite um valor
- **error:** emite um erro
- **complete:** finaliza o fluxo

#### 6\. Diferença entre Observable e Promise

- **Promise:** retorna apenas um valor
- **Observable:** pode retornar vários valores
- **Observable:** é cancelável

#### 7\. Async Pipe

Quando usamos **subscribe()** no componente, precisamos:

- Controlar quando os dados chegam
- Atualizar variáveis manualmente
- Nos preocupar com **unsubscribe** (em alguns casos)

```typescript
produtos: Product[] = [];

ngOnInit() {
  this.produtoService.listarProdutos().subscribe(dados => {
    this.produtos = dados;
  });
}
```

Esse modelo funciona, mas aumenta o acoplamento e a responsabilidade do componente.

O **async pipe** resolve isso automaticamente no template.

- Faz o **subscribe automaticamente**
- Atualiza a view quando os dados chegam
- Faz **unsubscribe automaticamente**

Ou seja, ele remove a necessidade de manipular manualmente Observables no componente.

```typescript
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { ProdutoService, Product } from '../services/produto.service';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.html'
})
export class ProdutosComponent {
  produtos$: Observable<Product[]>;

  constructor(private produtoService: ProdutoService) {
    this.produtos$ = this.produtoService.listarProdutos();
  }
}
```

Aqui não usamos subscribe. Apenas guardamos o Observable.

##### Template (.html)

```markup
<h1>Lista de Produtos</h1>

<ul>
  <li *ngFor="let produto of produtos$ | async">
    {{ produto.title }} - {{ produto.price | currency:'BRL' }}
  </li>
</ul>
```

O `| async` pega o Observable, faz o subscribe e entrega os dados diretamente para o template.

---

#### 4\. Exemplo com loading e controle de estado

```markup
<h1>Produtos</h1>

<ul *ngIf="produtos$ | async as produtos; else loading">
  <li *ngFor="let produto of produtos">
    {{ produto.title }}
  </li>
</ul>

<ng-template #loading>
  <p>Carregando produtos...</p>
</ng-template>
```

Aqui usamos **"as produtos"** para armazenar o resultado do async pipe e reutilizar sem chamar novamente.

---

#### 5\. Quando usar Async Pipe

- Quando estiver trabalhando com **Observable**
- Quando quiser código mais limpo
- Quando quiser evitar vazamento de memória

#### 6\. Quando NÃO usar

- Quando precisar manipular dados antes de exibir (usar subscribe + lógica)
- Quando precisar combinar múltiplos fluxos complexos no componente

---

#### Resumo direto

- **subscribe:** controle manual
- **async pipe:** controle automático (melhor para UI)

## Signal no Angular

O **signal** é um novo mecanismo reativo do Angular que permite armazenar estado e reagir automaticamente às mudanças desse estado.

- Substitui parcialmente o uso de Observables em cenários simples
- Permite leitura reativa com `()`
- Atualização com `.set()`

```typescript
const contador = signal(0);

contador.set(1);
console.log(contador()); // 1
```

## Passo a Passo: Criando exemplo prático com serviço, HTTP e navegação

### Passo 0 — Criar uma nova branch no GitHub

Acesse novamente o repositório no GitHub e crie uma nova branch baseada na branch **aula4** com o nome:

```bash
aula5-servicos-di-http-navegacao
```

Depois, no terminal do VSCode, execute:

```bash
git fetch
git checkout -b aula5-servicos-di-http-navegacao
```

### Passo 1 — Criar o serviço

Agora vamos criar um serviço para centralizar a busca dos produtos.

```bash
ng g s services/produto
```

### Passo 2 — Inserir a lógica do serviço

Abra o arquivo **produto.ts** que está dentro da pasta `services` e insira:

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

@Injectable({
  providedIn: 'root',
})
export class Produto {
  private readonly apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  listarProdutos(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  buscarProdutoPorId(id: string | number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}
```

### Passo 3 — Importar HttpClient e RouterOutlet

No componente principal da aplicação, no caso o **app.ts**, adicione os imports necessários para o roteamento funcionar.

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
```

### Passo 4 — Inserir a lógica da lista de produtos

Abra o arquivo **lista-produtos.ts** e insira:

```typescript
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

  constructor(private produtoService: Produto) {}

  ngOnInit(): void {
    this.produtoService.listarProdutos().subscribe({
      next: (dados: Product[]) => {
        this.produtos.set(dados);
        this.carregando.set(false);
      },
      error: (erro: any) => {
        console.error(erro);
        this.carregando.set(false);
      },
    });
  }
}
```

Agora abra o arquivo **lista-produtos.html** e insira:

```markup
<h1>Lista de Produtos</h1>

@if (carregando()) {
  <p>Carregando produtos...</p>
} @else {
  <ul>
    @for (produto of produtos(); track produto.id) {
      <li>
        {{ produto.title }} -
        <a [routerLink]="['/produto', produto.id]">Ver detalhes</a>
      </li>
    }
  </ul>
}
```

### Passo 5 — Inserir a lógica do detalhe do produto

Abra o arquivo **detalhe-produto.ts** e insira:

```typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Produto, Product } from '../../services/produto';

@Component({
  selector: 'app-detalhe-produto',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto implements OnInit {
  produto = signal<Product | null>(null);
  carregando = signal(true);
  erro = signal(false);

  constructor(
    private route: ActivatedRoute,
    private produtoService: Produto,
  ) {}

  get produtoDetalhe(): Product | null {
    return this.produto();
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('ID do produto não encontrado na rota');
      this.carregando.set(false);
      this.erro.set(true);
      return;
    }

    this.produtoService.buscarProdutoPorId(id).subscribe({
      next: (dados) => {
        this.produto.set(dados);
        this.carregando.set(false);
      },
      error: (erro) => {
        console.error('Erro ao buscar produto:', erro);
        this.carregando.set(false);
        this.erro.set(true);
      },
    });
  }
}
```

### Passo 6 — Inserir o template do detalhe do produto

Agora abra o arquivo **detalhe-produto.html** e insira:

```markup
@if (carregando()) {
  <p>Carregando produto...</p>
} @else if (erro()) {
  <p>Erro ao carregar o produto.</p>
  <a routerLink="/">Voltar</a>
} @else if (produto(); as p) {
  <h1>{{ p.title }}</h1>
  <img [src]="p.image" [alt]="p.title" width="150" />
  <p>{{ p.description }}</p>
  <p><strong>Preço:</strong> {{ p.price | currency:'BRL' }}</p>

  <a routerLink="/">Voltar</a>
}
```

### Passo 7 — Configurar o HttpClient

Para que o Angular consiga fazer requisições HTTP, precisamos ativar o provider do HttpClient na configuração da aplicação.

No arquivo principal de configuração da aplicação, **app.config.ts**, insira algo como:

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
};
```

### Passo 8 — Rodar a aplicação

No terminal, execute:

```bash
ng serve
```

Acesse:

```bash
http://localhost:4200
```

Você verá a listagem de produtos carregada a partir de uma API. Ao clicar no link de detalhes, será feita a navegação para outra rota e o identificador do produto será transferido pela URL.

### Passo 10 — Entendendo o que foi feito

Neste exemplo prático utilizamos:

- **Serviço** para centralizar a busca de dados
- **Injeção de Dependências** para fornecer o serviço ao componente
- **HttpClient** para consumir uma API

### Último Passo - Subindo para o Git

Agora vamos salvar tudo no repositório:

```bash
git add .
git commit -m "aula 5 servicos di http navegacao"
git push
```

## Dever de Casa

### Criar um serviço para listar usuários da Fake Store API

Crie um serviço no Angular responsável por buscar a lista de usuários da API **Fake Store API**, utilizando o endpoint `https://fakestoreapi.com/users`.

Depois disso, faça a injeção desse serviço no componente **painel-adm** para que, ao carregar o componente, os usuários sejam buscados e exibidos na tela.

**Obs**: Não se esqueça de subir as alterações para o Git na branch dessa aula após terminar o dever

**Requisitos do dever de casa:**

- Criar um serviço chamado **usuario.ts**
- No serviço, criar um método chamado **listarUsuarios()** que faça a requisição GET para a Fake Store API
- Injetar o serviço no componente **painel-adm**
- Chamar o método **listarUsuarios()** no componente ao inicializar a página do componente painel-adm
- Armazenar os dados retornados em uma variável chamada **usuarios**
- Exibir na tela pelo menos o **firstname** e **email** de cada usuário

**Dica:** lembre-se de verificar se o `provideHttpClient()` já foi configurado no `app.config.ts`.

**Gabarito:**

**1\. Serviço: `usuario.ts`**

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Usuario {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/users';

  listarUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
```

**2\. Componente: `painel-adm.ts`**

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Usuario } from '../services/usuario';

@Component({
  selector: 'app-painel-adm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css'
})
export class PainelAdm implements OnInit {
  private usuarioService = inject(Usuario);

  usuarios: any[] = [];

  ngOnInit(): void {
    this.usuarioService.listarUsuarios().subscribe({
      next: (resposta) => {
        this.usuarios = resposta;
      },
      error: (erro) => {
        console.error('Erro ao buscar usuários:', erro);
      }
    });
  }
}
```

**3\. Template: `painel-adm.html`**

```html
<h2>Painel Administrativo</h2>

<ul>
  @for (usuario of usuarios; track usuario.id) {
    <li>
      <strong>Nome:</strong> {{ usuario.name.firstname }} {{ usuario.name.lastname }} <br>
      <strong>Username:</strong> {{ usuario.username }} <br>
      <strong>Email:</strong> {{ usuario.email }}
    </li>
  }
</ul>
```

**4\. Configuração do HTTP no `app.config.ts`**

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()],
};
```