---
title: "Aula 3 : Angular - Data Binding e Pipes"
source: "https://professorfabio.site/step/angular/aula3.html"
author:
published:
created: 2026-11-21
description:
tags:
  - "clippings"
---
## Ligação de dados no Angular (Data Binding)

### 6\. O que é Data Binding?

Data Binding é o mecanismo que permite conectar os dados do componente com o template HTML.

É graças ao Data Binding que conseguimos exibir valores na tela, capturar eventos do usuário e sincronizar informações entre a interface e a lógica da aplicação.

### 7\. Tipos principais de Data Binding

- **Interpolação**
- **Property Binding**
- **Event Binding**
- **Two-Way Data Binding**

### 8\. Interpolação

A interpolação é usada para exibir valores do componente no HTML.

```markup
<h1>{{ titulo }}</h1>
<p>Bem-vindo, {{ nomeUsuario }}</p>
```

As expressões dentro de `{{ }}` são avaliadas pelo Angular e exibidas no template.

### 9\. Property Binding

O Property Binding é usado para enviar valores do componente para propriedades de elementos HTML.

```markup
// No componente temos as variáveis:
imagemUrl = 'caminho/para/imagem.jpg';
descricaoImagem = 'Descrição da imagem';
botaoDesabilitado = true;

<img [src]="imagemUrl" [alt]="descricaoImagem" />
<button [disabled]="botaoDesabilitado">Salvar</button>
```

Aqui, o Angular preenche as propriedades do HTML com os valores das variáveis do componente.

### 10\. Event Binding

O Event Binding permite capturar eventos da interface, como clique, digitação, foco e outros.

```markup
<button (click)="mostrarMensagem()">Clique aqui</button>
```

Quando o botão for clicado, o método **mostrarMensagem()** será executado.

### 11\. Two-Way Data Binding

O Two-Way Data Binding faz uma ligação em dois sentidos: do componente para a interface e da interface para o componente.

Esse recurso é muito usado em formulários.

```markup
// No componente temos a variável: nome = '';

<input [(ngModel)]="nome" />
<p>Nome digitado: {{ nome }}</p>
```

Nesse exemplo, tudo o que for digitado no campo de entrada será automaticamente refletido na variável **nome**, e o valor atualizado também aparecerá no parágrafo.

Para usar **ngModel**, normalmente precisamos importar o **FormsModule** na propriedade **imports** do componente.

## Pipes em uma aplicação Angular

### 12\. O que são Pipes?

Pipes são recursos do Angular usados para transformar dados no template antes de exibi-los ao usuário.

Em vez de alterar o valor original no componente, o pipe modifica apenas a forma como ele será apresentado na interface.

### 13\. Para que servem os Pipes?

- Formatar textos
- Formatar datas
- Formatar moedas
- Formatar números
- Organizar dados para exibição

### 14\. Sintaxe de um Pipe

```markup
{{ valor | nomeDoPipe }}
```

O símbolo **|** indica que o valor será transformado pelo pipe.

### 15\. Exemplos de Pipes nativos

- **uppercase** → deixa o texto em maiúsculo
- **lowercase** → deixa o texto em minúsculo
- **titlecase** → primeira letra maiúscula
- **date** → formata datas
- **currency** → formata valores monetários
- **number** → formata números
- **percent** → formata porcentagem

### Exemplo com uppercase

```markup
<p>{{ nome | uppercase }}</p>
```

### Exemplo com date

```markup
<p>{{ hoje | date:'dd/MM/yyyy' }}</p>
```

### Exemplo com currency

```markup
<p>{{ preco | currency:'BRL' }}</p>
```

### 16\. Encadeando Pipes

Também podemos aplicar mais de um pipe em sequência.

```markup
<p>{{ nomeCompleto | lowercase | titlecase }}</p>
```

## Passo a Passo: Aplicando data binding e pipes

### Passo 0 — Criar uma nova branch no GitHub

Acesse novamente o repositório no GitHub e crie agora uma nova branch baseada na branch **aula2-diretivas** com o nome abaixo:

```bash
aula3-binding-pipes
```

Depois, no terminal do VSCode, dentro da pasta do projeto, execute:

```bash
git fetch
git checkout -b aula3-binding-pipes
```

### Passo 1 — Criar um novo componente

Agora vamos criar um componente para praticar os conceitos desta aula.

```bash
ng g c aula3
```

### Passo 2 — Inserir a lógica do componente

Abra o arquivo **aula3.ts** e insira o código abaixo:

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-aula3',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aula3.html',
  styleUrl: './aula3.css',
})
export class Aula3 {
  nome = 'Fabio';
  botaoDesabilitado = false;
  perfil = 'admin';
  hoje = new Date();
  preco = 199.9;

  mostrarMensagem() {
    alert('Botão clicado com sucesso!');
  }

  habilitarDesabilitarBotao(){
    this.botaoDesabilitado = !this.botaoDesabilitado;
  }

}
```

### Passo 3 — Inserir o template HTML do componente

Abra o arquivo **aula3.html** e insira o código abaixo:

```markup
<h1>{{ nome | uppercase }}</h1>

<input [(ngModel)]="nome" placeholder="Digite seu nome" />

<button (click)="habilitarDesabilitarBotao()">
Habilitar Botão
</button>

<button (click)="mostrarMensagem()" [disabled]="botaoDesabilitado">
  Exibir mensagem
</button>

<p>Data atual: {{ hoje | date:'dd/MM/yyyy' }}</p>
<p>Preço do produto: {{ preco | currency:'BRL' }}</p>
```

### Passo 4 — Inserir o componente no template principal

Entre em `app.ts` e substitua todo código dentro dele pelo código abaixo:

```typescript
import { Component, signal } from '@angular/core';
import { Aula3 } from './aula3/aula3';

@Component({
  selector: 'app-root',
  imports: [Aula3],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('controle-estoque');
}
```

Perceba que toda vez que criarmos um componente, precisamos importá-lo no arquivo principal da aplicação caso queiramos usá-lo dentro do template do app.html

Agora entre no arquivo **app.html**, apague o conteúdo atual e insira:

```markup
<app-aula3></app-aula3>
```

### Passo 5 — Entendendo o que foi feito

Nesse exemplo, aplicamos vários conceitos importantes:

- **Interpolação** para exibir variáveis
- **Two-Way Data Binding** com ngModel
- **Event Binding** com click
- **Property Binding** com disabled
- **Pipes** para formatação dos dados

### Passo 6 — Rodar a aplicação

No terminal execute:

```bash
ng serve
```

Acesse:

```bash
http://localhost:4200
```

Você verá um exemplo prático reunindo diretivas, ligação de dados e pipes em uma mesma interface.

### Passo 7 — Testar alterações

Faça alguns testes na aplicação:

- Digite outro nome no campo de entrada
- Veja o nome sendo atualizado em tempo real
- Clique no botão para alternar o estado de login
- Observe os produtos sendo renderizados em lista
- Veja a data e o valor monetário formatados

### Último Passo - Subindo para o Git

Agora vamos salvar as alterações no repositório.

```bash
git add .
git commit -m "aula 3 data binding e pipes"
git push
```

## Dever de Casa

### Criar pipe para os salarios e para o nome de cada usuário

Criar pipe para os salarios e para o nome de cada usuário dentro do componente `painel-adm`

Você deve acrescentar a propriedade `salario` a cada usuário e também na interface

**Obs**: Não se esqueça de subir as alterações para o Git na branch dessa aula após terminar o dever

**Gabarito:**

**1\. Componente: `painel-adm.ts`**

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  salario: number;
}

@Component({
  selector: 'app-painel-adm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css'
})
export class PainelAdm implements {
  usuarios: Usuario[] = [
    { id: 1, nome: 'Alice', email: 'alice@example.com', salario: 5000 },
    { id: 2, nome: 'Bob', email: 'bob@example.com', salario: 2000 },
    { id: 3, nome: 'Charlie', email: 'charlie@example.com', salario: 9000 }
  ];
}
```

**2\. Template: `painel-adm.html`**

```markup
<h2>Lista de Usuários</h2>
<ul>
  @for (usuario of usuarios; track usuario.id) {
    <li>
      <strong>{{ usuario.nome | uppercase }}</strong> - {{ usuario.email }} - Salário: {{ usuario.salario | currency:'BRL' }}
    </li>
  } @empty {
    <li>Nenhum usuário encontrado</li>
  }
</ul>
```