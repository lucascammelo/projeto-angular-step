---
title: "Aula 7: Angular - Ciclo de Vida de Componentes e Passagem de Dados"
source: "https://professorfabio.site/step/angular/aula7.html"
author:
published:
created: 2026-12-12
description:
tags:
  - "clippings"
---
## Comunicação entre Componentes no Angular

Em aplicações Angular, é muito comum precisarmos trocar informações entre componentes.

Por exemplo:

- Um componente pai envia dados para um componente filho
- Um componente filho avisa ao pai que algo aconteceu
- Dois componentes compartilham informações por meio de um serviço

As principais formas de comunicação entre componentes são:

- **@Input()** → pai envia dados para o filho
- **@Output()** → filho envia eventos para o pai
- **Serviços** → compartilhamento entre componentes

## Usando Input

O **@Input()** permite que um componente receba dados de outro componente.

Normalmente usamos Input quando um componente pai precisa enviar uma informação para um componente filho.

### Exemplo conceitual

Imagine que temos um componente pai com o nome de um usuário e queremos mostrar esse nome em um componente filho.

### Componente filho com Input

```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-filho',
  templateUrl: './filho.html',
  styleUrl: './filho.css'
})
export class Filho {
  @Input() nome = '';
}
```

### Template do componente filho

```markup
<p>Nome recebido do componente pai: {{ nome }}</p>
```

### Componente pai enviando o dado

```markup
<app-filho [nome]="nomeUsuario"></app-filho>
```

Nesse caso, o componente pai envia o valor da variável `nomeUsuario` para a propriedade `nome` do filho.

## Usando Output

O **@Output()** permite que um componente filho envie um evento para o componente pai.

Isso é muito útil quando o filho precisa avisar ao pai que alguma ação aconteceu, como clicar em um botão, remover um item ou salvar dados.

### Componente filho com Output

```typescript
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filho',
  templateUrl: './filho.html',
  styleUrl: './filho.css'
})
export class Filho {
  @Output() mensagemEnviada = new EventEmitter<string>();

  enviarMensagem() {
    this.mensagemEnviada.emit('Olá, pai!');
  }
}
```

### Template do componente filho

```markup
<button (click)="enviarMensagem()">Enviar mensagem para o pai</button>
```

### Componente pai ouvindo o evento

```markup
<app-filho (mensagemEnviada)="receberMensagem($event)"></app-filho>
```

```typescript
mensagem = '';

receberMensagem(texto: string) {
  this.mensagem = texto;
}
```

Quando o botão do filho for clicado, o pai receberá o valor enviado no método `receberMensagem()`.

## Input e Output juntos

Em muitos casos, usamos **Input** e **Output** juntos.

O pai envia dados para o filho, e o filho responde enviando eventos de volta.

Isso cria uma comunicação organizada e bastante comum em aplicações Angular.

## Outras formas de passar dados entre componentes

### 1\. De pai para filho com Input

É a forma mais direta quando existe relação hierárquica entre os componentes.

### 2\. De filho para pai com Output

É usada quando o filho precisa notificar o pai sobre alguma ação.

### 3\. Entre componentes sem relação direta usando serviço

Quando dois componentes não têm relação direta de pai e filho, uma forma comum de comunicação é usar um **serviço compartilhado**.

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MensagemService {
  mensagem = 'Mensagem compartilhada';
}
```

Nesse caso, múltiplos componentes podem usar o mesmo serviço e acessar os mesmos dados.

### 4\. Por rotas e parâmetros

Outra forma de passar dados é por rotas, query params ou state de navegação, como vimos em aulas anteriores.

## Ciclo de Vida de Componentes no Angular

Todo componente Angular passa por etapas desde o momento em que é criado até o momento em que é destruído.

Essas etapas são chamadas de **ciclo de vida do componente**.

O Angular disponibiliza métodos especiais, chamados de **hooks do ciclo de vida**, para executarmos lógicas em momentos específicos.

### Para que serve o ciclo de vida?

- Executar lógica quando o componente inicia
- Reagir a alterações em dados recebidos
- Manipular dados quando a interface estiver pronta
- Limpar recursos quando o componente for destruído

### Principais hooks do ciclo de vida

| Hook | Função |
| --- | --- |
| ngOnChanges | Executa quando um valor recebido por Input muda |
| ngOnInit | Executa após a criação do componente |
| ngDoCheck | Permite verificações manuais de mudança |
| ngAfterViewInit | Executa após a view estar pronta |
| ngOnDestroy | Executa antes do componente ser destruído |

### Exemplo de ngOnInit

O **ngOnInit** é muito utilizado para inicializar dados, chamar serviços e preparar o componente.

```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-exemplo',
  template: '<p>Componente iniciado</p>'
})
export class ExemploComponent implements OnInit {
  ngOnInit(): void {
    console.log('Componente iniciado com ngOnInit');
  }
}
```

### Exemplo de ngOnChanges

O **ngOnChanges** é útil quando o componente recebe dados de outro componente através de `@Input()`.

```typescript
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-filho',
  template: '<p>{{ nome }}</p>'
})
export class FilhoComponent implements OnChanges {
  @Input() nome = '';

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Mudanças recebidas:', changes);
  }
}
```

### Exemplo de ngOnDestroy

O **ngOnDestroy** é usado para limpar intervalos, subscriptions e outros recursos ativos.

```typescript
import { Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-relogio',
  template: '<p>Relógio ativo</p>'
})
export class RelogioComponent implements OnDestroy {
  intervalo: any;

  constructor() {
    this.intervalo = setInterval(() => {
      console.log('Executando intervalo...');
    }, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalo);
    console.log('Componente destruído');
  }
}
```

## Resumo

- O ciclo de vida controla o comportamento do componente
- `ngOnInit` é usado para inicialização
- `ngOnChanges` reage a mudanças em Inputs
- `ngOnDestroy` limpa recursos
- `@Input()` envia dados do pai para o filho
- `@Output()` envia eventos do filho para o pai
- Serviços ajudam a compartilhar dados entre componentes

## Passo a Passo: Criando comunicação entre componentes com Input e Output

> **[Alterado]** Este passo a passo já está adaptado às pastas deste projeto. O que mudou em relação ao original do professor está marcado com **[Alterado]**. Os códigos dos passos 3, 4, 5 e 6 são idênticos aos dele.

### Passo 0 — Criar branch e acessar a branch

A branch nova parte da **aula6-guards**. No terminal, na raiz do repositório, execute:

```bash
git checkout aula6-guards
git checkout -b aula7-ciclo-vida-input-output
```

> **[Alterado]** Não precisa criar a branch no GitHub antes: o `git push -u` do último passo cria ela lá. Como você está na `aula6.1-guards-api`, o primeiro comando volta para a `aula6-guards`, que é a base que o professor pede. Rode cada comando **uma vez só**; se aparecer "a branch already exists", é porque ela já foi criada e basta `git checkout aula7-ciclo-vida-input-output`.
>
> Nesta branch o login e o `adminGuard` da aula 6.1 não existem. É o esperado: eles ficam guardados na branch `aula6.1-guards-api`.

### Passo 1 — Criar os componentes

Vamos criar dois componentes: um componente pai e um componente filho.

Entre na pasta do projeto Angular e rode os comandos:

```bash
cd minha-aplicacao-angular
ng g c pages/componente-pai
ng g c components/componente-filho
```

> **[Alterado]** Só o `cd` é novo. Os comandos `ng` são os mesmos do professor e criam as pastas `src/app/pages/` e `src/app/components/`.

### Passo 2 — Configurar a rota do componente pai

Agora abra o arquivo `app.routes.ts`, **apague tudo** e cole o código abaixo:

```typescript
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'produtos',
    pathMatch: 'full',
  },
  {
    path: 'produtos',
    loadComponent: () =>
      import('./aula5/pages/lista-produtos/lista-produtos').then(
        (m) => m.ListaProdutos
      ),
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./aula5/pages/detalhe-produto/detalhe-produto').then(
        (m) => m.DetalheProduto
      ),
  },
  {
    path: 'painel-adm',
    loadComponent: () =>
      import('./painel-adm/painel-adm').then(
        (m) => m.PainelAdm
      ),
    canActivate: [authGuard],
  },
  {
    path: 'componente-pai',
    loadComponent: () =>
      import('./pages/componente-pai/componente-pai').then(
        (m) => m.ComponentePai
      ),
  },
  {
    path: '**',
    redirectTo: 'produtos',
  }
];
```

> **[Alterado]** Três caminhos diferentes do original, que quebrariam o build:
>
> - `./guards/auth.guard` virou `./guards/auth-guard` (o arquivo se chama `auth-guard.ts`).
> - A lista e o detalhe de produtos estão em `./aula5/pages/`, não em `./pages/`.
>
> A rota nova desta aula é só a `componente-pai`, e ela usa `./pages/` mesmo, porque o Passo 1 cria o componente lá.

### Passo 3 — Criar a lógica do componente filho

Agora abra o arquivo `components/componente-filho/componente-filho.ts` e insira:

```typescript
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-componente-filho',
  imports: [],
  templateUrl: './componente-filho.html',
  styleUrl: './componente-filho.css'
})
export class ComponenteFilho implements OnChanges {
  @Input() nome = '';
  @Output() mensagemEnviada = new EventEmitter<string>();

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Valor recebido pelo filho mudou:', changes);
  }

  enviarMensagem(): void {
    this.mensagemEnviada.emit('Mensagem enviada do filho para o pai');
  }
}
```

### Passo 4 — Criar o template do componente filho

Agora abra o arquivo `components/componente-filho/componente-filho.html` e insira:

```markup
<h2>Componente Filho</h2>
<p>Nome recebido do pai: {{ nome }}</p>

<button (click)="enviarMensagem()">
  Enviar mensagem para o pai
</button>
```

### Passo 5 — Criar a lógica do componente pai

Agora abra o arquivo `pages/componente-pai/componente-pai.ts` e insira:

```typescript
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ComponenteFilho } from '../../components/componente-filho/componente-filho';

@Component({
  selector: 'app-componente-pai',
  imports: [CommonModule, RouterModule, ComponenteFilho],
  templateUrl: './componente-pai.html',
  styleUrl: './componente-pai.css'
})
export class ComponentePai implements OnInit, OnDestroy {
  nomeUsuario = 'Fabio';
  mensagemRecebida = '';

  ngOnInit(): void {
    console.log('Componente pai iniciado');
  }

  ngOnDestroy(): void {
    console.log('Componente pai destruído');
  }

  receberMensagem(mensagem: string): void {
    this.mensagemRecebida = mensagem;
  }

  alterarNome(): void {
    this.nomeUsuario = 'Novo nome enviado pelo pai';
  }
}
```

### Passo 6 — Criar o template do componente pai

Agora abra o arquivo `pages/componente-pai/componente-pai.html` e insira:

```markup
<h1>Componente Pai</h1>

<p>Mensagem recebida do filho: {{ mensagemRecebida }}</p>

<button (click)="alterarNome()">Alterar nome enviado ao filho</button>

<hr />

<app-componente-filho
  [nome]="nomeUsuario"
  (mensagemEnviada)="receberMensagem($event)"
></app-componente-filho>

<br />
<br />

<a routerLink="/produtos">Voltar para produtos</a>
```

### Passo 7 — Entendendo o que foi feito

O componente pai envia dados ao filho usando:

```markup
[nome]="nomeUsuario"
```

Já o componente filho envia eventos de volta ao pai usando:

```markup
(mensagemEnviada)="receberMensagem($event)"
```

Além disso:

- O pai usa `ngOnInit` e `ngOnDestroy`
- O filho usa `ngOnChanges` para reagir ao Input
- O filho dispara um evento com `EventEmitter`

### Passo 8 — Rodar a aplicação

Dentro da pasta `minha-aplicacao-angular`:

```bash
ng serve
```

Depois, acesse a rota abaixo no navegador:

```bash
http://localhost:4200/componente-pai
```

### Passo 9 — Testar a comunicação entre componentes

Abra o console do navegador (F12 → Console) para ver as mensagens do ciclo de vida.

Ao abrir a página, o componente filho receberá o nome enviado pelo pai. No console aparecem "Componente pai iniciado" e "Valor recebido pelo filho mudou".

Ao clicar no botão do pai, o valor enviado pelo Input mudará, e o `ngOnChanges` do filho será executado (nova mensagem no console).

Ao clicar no botão do filho, ele enviará uma mensagem para o pai usando Output.

Ao clicar em "Voltar para produtos", o console mostra "Componente pai destruído" (`ngOnDestroy`).

### Último Passo - Subindo para o Git

Na raiz do repositório:

```bash
cd ..
git add .
git commit -m "aula 7 ciclo de vida input output"
git push -u origin aula7-ciclo-vida-input-output
```

> **[Alterado]** O `cd ..` volta para a raiz, para o `git add .` incluir também a pasta `aulas-professor/`. O `-u origin ...` cria a branch no GitHub no primeiro push.

## Dever de Casa

### Criar comunicação entre componente pai e componente filho

Crie um componente filho que receba uma propriedade chamada `produto` via `@Input()`.

Esse componente deve exibir o nome e o preço do produto.

Além disso, o componente filho deve possuir um botão para avisar ao pai que o produto foi selecionado, utilizando `@Output()`.

Quando o evento for disparado, o componente pai deve exibir na tela uma mensagem informando qual produto foi selecionado.

**Obs**: Suba o código para o Git após finalizar.

> **[Alterado]** O gabarito não diz como criar os componentes. Pelos imports dele, os dois ficam direto em `src/app/`. Dentro de `minha-aplicacao-angular`:
>
> ```bash
> ng g c produto-filho
> ng g c produto-pai
> ```
>
> Para ver o resultado: `http://localhost:4200/produto-pai`.

**Gabarito:**

**1\. Arquivo `produto-filho.ts`**

```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-produto-filho',
  imports: [],
  templateUrl: './produto-filho.html',
  styleUrl: './produto-filho.css'
})
export class ProdutoFilho {
  @Input() produto: any;
  @Output() produtoSelecionado = new EventEmitter<string>();

  selecionarProduto(): void {
    this.produtoSelecionado.emit(this.produto.nome);
  }
}
```

**2\. Arquivo `produto-filho.html`**

```markup
<p>Produto: {{ produto.nome }}</p>
<p>Preço: {{ produto.preco }}</p>
<button (click)="selecionarProduto()">Selecionar produto</button>
```

**3\. Arquivo `produto-pai.ts`**

```typescript
import { Component } from '@angular/core';
import { ProdutoFilho } from '../produto-filho/produto-filho';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produto-pai',
  imports: [CommonModule, ProdutoFilho],
  templateUrl: './produto-pai.html',
  styleUrl: './produto-pai.css',
})
export class ProdutoPai {
  produto = {
    nome: 'Notebook',
    preco: 3500,
  };

  mensagem = '';

  receberProdutoSelecionado(nomeProduto: string): void {
    this.mensagem = `Produto selecionado: ${nomeProduto}`;
  }
}
```

**4\. Arquivo `produto-pai.html`**

```markup
<p>{{ mensagem }}</p>

<app-produto-filho
  [produto]="produto"
  (produtoSelecionado)="receberProdutoSelecionado($event)"
></app-produto-filho>
```

**5\. Arquivo `app.routes.ts`**

> **[Alterado]** Mesma correção do Passo 2: a lista e o detalhe apontam para `./aula5/pages/`. Apague tudo do arquivo e cole este inteiro.

```typescript
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'produtos',
    pathMatch: 'full',
  },
  {
    path: 'produtos',
    loadComponent: () =>
      import('./aula5/pages/lista-produtos/lista-produtos').then((m) => m.ListaProdutos),
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./aula5/pages/detalhe-produto/detalhe-produto').then((m) => m.DetalheProduto),
  },
  {
    path: 'painel-adm',
    loadComponent: () => import('./painel-adm/painel-adm').then((m) => m.PainelAdm),
    canActivate: [authGuard],
  },
  {
    path: 'componente-pai',
    loadComponent: () =>
      import('./pages/componente-pai/componente-pai').then((m) => m.ComponentePai),
  },
  {
    path: 'produto-pai',
    loadComponent: () => import('./produto-pai/produto-pai').then((m) => m.ProdutoPai),
  },
  {
    path: '**',
    redirectTo: 'produtos',
  },
];
```
