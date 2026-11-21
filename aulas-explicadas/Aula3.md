# Aula 3: Data Binding e Pipes (versão explicada)

> Versão didática da [Aula 3 do professor](../aulas-professor/aula3.md), já com os nomes e pastas **do seu projeto**.
> Branch: `aula3-binding-pipes` · Código em `src/app/aula3/`

---

## 1. A ideia em uma frase

**Data binding** é o "fio" que liga o `.ts` (os dados) ao `.html` (a tela). Quando um lado muda, o outro acompanha. **Pipes** são "filtros" que mudam **só a aparência** de um valor na tela: deixar em maiúsculo, formatar data, mostrar em reais.

---

## 2. Os 4 tipos de data binding

Você já usou alguns sem saber o nome. O segredo está nos **símbolos**:

| Tipo | Símbolo | Direção | Exemplo |
|---|---|---|---|
| **Interpolação** | `{{ }}` | `.ts` → tela (texto) | `<h1>{{ nome }}</h1>` |
| **Property binding** | `[ ]` | `.ts` → propriedade do HTML | `<button [disabled]="bloqueado">` |
| **Event binding** | `( )` | tela → `.ts` (evento) | `<button (click)="salvar()">` |
| **Two-way binding** | `[( )]` | os **dois** sentidos | `<input [(ngModel)]="nome">` |

```
         {{ }}  e  [ ]
   .ts ─────────────────▶ tela
   .ts ◀───────────────── tela
              ( )

   [( )] = as duas setas ao mesmo tempo
```

> **Para decorar o `[( )]`:** ele é chamado de **"banana na caixa"** 🍌📦. Os `( )` (a banana) ficam **dentro** dos `[ ]` (a caixa). Nunca `([ ])`.

### Interpolação: `{{ }}`

```html
<h1>{{ titulo }}</h1>
<p>Bem-vindo, {{ nomeUsuario }}</p>
<p>Total: {{ preco * quantidade }}</p>   <!-- pode até fazer contas -->
```

### Property binding: `[ ]`

Coloca o valor de uma variável **numa propriedade** de um elemento HTML.

```html
<img [src]="imagemUrl" [alt]="descricaoImagem" />
<button [disabled]="botaoDesabilitado">Salvar</button>
```

**Com ou sem colchetes, qual a diferença?**

```html
<img src="imagemUrl">      <!-- ❌ procura um arquivo chamado literalmente "imagemUrl" -->
<img [src]="imagemUrl">    <!-- ✅ usa o VALOR da variável imagemUrl -->
```

Com `[ ]`, o que está entre aspas é **código**. Sem `[ ]`, é **texto puro**. Na aula 4 você usa a mesma regra com `routerLink` e `[routerLink]`.

### Event binding: `( )`

```html
<button (click)="mostrarMensagem()">Clique aqui</button>
<input (keyup)="digitou()" />          <!-- ao soltar uma tecla -->
<input (focus)="entrou()" />           <!-- ao clicar dentro do campo -->
```

### Two-way binding: `[(ngModel)]`

```html
<input [(ngModel)]="nome" />
<p>Nome digitado: {{ nome }}</p>
```

- Você digita no campo → a variável `nome` muda.
- A variável `nome` muda no `.ts` → o campo atualiza.

> ⚠️ `ngModel` precisa de **`FormsModule`** no `imports` do componente.

---

## 3. Pipes

```html
{{ valor | nomeDoPipe }}
{{ valor | nomeDoPipe:'configuração' }}
```

O `|` funciona como um **filtro de Instagram**: a foto original (a variável) não muda, só o jeito como ela aparece.

| Pipe | Entrada | Saída |
|---|---|---|
| `uppercase` | `'lucas'` | `LUCAS` |
| `lowercase` | `'LUCAS'` | `lucas` |
| `titlecase` | `'lucas camelo'` | `Lucas Camelo` |
| `date:'dd/MM/yyyy'` | `new Date()` | `21/11/2026` |
| `currency:'BRL'` | `199.9` | `R$199,90` |
| `number:'1.2-2'` | `3.14159` | `3,14` |
| `percent` | `0.25` | `25%` |

**Encadeando** (aplica um, depois o outro, da esquerda para a direita):

```html
<p>{{ nomeCompleto | lowercase | titlecase }}</p>
<!-- "LUCAS CAMELO" → "lucas camelo" → "Lucas Camelo" -->
```

> 💡 Se o `currency` mostrar `$` em vez de `R$`, ou ponto em vez de vírgula, é porque o idioma do app não está configurado para português. Não é erro seu. O professor pode mostrar isso depois.

> ⚠️ Os pipes `date`, `currency` etc. precisam de **`CommonModule`** no `imports` (ou do pipe específico, ex: `DatePipe`).

---

## 4. Passo a passo

### Passo 0: branch

```bash
git fetch
git checkout -b aula3-binding-pipes
```

### Passo 1: criar o componente

```bash
ng g c aula3
```

### Passo 2: a lógica (`aula3.ts`)

```ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  // pipes (date, currency, uppercase...)
import { FormsModule } from '@angular/forms';    // [(ngModel)]

@Component({
  selector: 'app-aula3',
  imports: [CommonModule, FormsModule],
  templateUrl: './aula3.html',
  styleUrl: './aula3.css',
})
export class Aula3 {
  nome = 'Fabio';             // ligado ao input (two-way) e ao <h1>
  botaoDesabilitado = false;  // ligado ao [disabled] do botão
  perfil = 'admin';
  hoje = new Date();          // data e hora de agora
  preco = 199.9;

  mostrarMensagem() {
    alert('Botão clicado com sucesso!');
  }

  // inverte: liberado ↔ bloqueado
  habilitarDesabilitarBotao() {
    this.botaoDesabilitado = !this.botaoDesabilitado;
  }
}
```

### Passo 3: o template (`aula3.html`)

```html
<!-- INTERPOLAÇÃO + PIPE: mostra o nome sempre em MAIÚSCULO -->
<h1>{{ nome | uppercase }}</h1>

<!-- TWO-WAY: o que você digitar muda "nome", e o <h1> acima muda junto -->
<input [(ngModel)]="nome" placeholder="Digite seu nome" />

<!-- EVENT: cada clique liga/desliga o outro botão -->
<button (click)="habilitarDesabilitarBotao()">Habilitar Botão</button>

<!-- EVENT + PROPERTY: o clique mostra o alerta,
     mas só funciona se [disabled] for false -->
<button (click)="mostrarMensagem()" [disabled]="botaoDesabilitado">
  Exibir mensagem
</button>

<!-- PIPES de formatação -->
<p>Data atual: {{ hoje | date:'dd/MM/yyyy' }}</p>
<p>Preço do produto: {{ preco | currency:'BRL' }}</p>
```

### Passo 4: colocar na tela

```ts
// app.ts
import { Aula3 } from './aula3/aula3';

@Component({
  selector: 'app-root',
  imports: [Aula3],
  ...
})
export class App {}
```

```html
<!-- app.html -->
<app-aula3></app-aula3>
```

### Passo 5: testar

```bash
ng serve
```

1. Digite no campo e veja o título mudar **enquanto você digita** (em maiúsculo).
2. Clique em **Habilitar Botão** e veja o "Exibir mensagem" ficar cinza (bloqueado). Clique de novo e ele volta.
3. Com o botão liberado, clique em **Exibir mensagem** e aparece o alerta.
4. Confira a data em `dd/MM/yyyy` e o preço em reais.

### Passo 6: Git

```bash
git add .
git commit -m "aula 3 data binding e pipes"
git push
```

---

## 5. Juntando tudo: um botão só, 3 bindings

```html
<button
  (click)="mostrarMensagem()"        ← EVENT: tela avisa o .ts
  [disabled]="botaoDesabilitado">    ← PROPERTY: .ts controla o HTML
  {{ textoDoBotao | uppercase }}     ← INTERPOLAÇÃO + PIPE
</button>
```

---

## 6. Erros comuns

| Erro / sintoma | Causa | Solução |
|---|---|---|
| `Can't bind to 'ngModel' since it isn't a known property of 'input'` | faltou `FormsModule` | adicionar `FormsModule` no `imports` |
| `No pipe found with name 'currency'` (ou `date`, `uppercase`) | faltou `CommonModule` | adicionar `CommonModule` |
| Digita no input e nada muda | escreveu `([ngModel])` (caixa dentro da banana) | o certo é `[(ngModel)]` |
| `<img src="variavel">` não carrega | sem colchetes, virou texto fixo | `[src]="variavel"` |

---

## 7. Dever de casa: pipes no `painel-adm`

Adicione `salario` na interface e nos usuários (o painel-adm é o mesmo da aula 2):

```ts
// painel-adm/painel-adm.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // ← agora precisa, por causa dos pipes

interface Usuario {
  id: number;
  nome: string;
  email: string;
  salario: number;    // ← campo novo
}

@Component({
  selector: 'app-painel-adm',
  imports: [CommonModule],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css',
})
export class PainelAdm {   // ⚠️ sem o "implements" do gabarito, que dá erro
  usuarios: Usuario[] = [
    { id: 1, nome: 'Alice', email: 'alice@example.com', salario: 5000 },
    { id: 2, nome: 'Bob', email: 'bob@example.com', salario: 2000 },
    { id: 3, nome: 'Charlie', email: 'charlie@example.com', salario: 9000 },
  ];
}
```

```html
<!-- painel-adm/painel-adm.html -->
<h2>Lista de Usuários</h2>
<ul>
  @for (usuario of usuarios; track usuario.id) {
    <li>
      <strong>{{ usuario.nome | uppercase }}</strong>
      - {{ usuario.email }}
      - Salário: {{ usuario.salario | currency:'BRL' }}
    </li>
  } @empty {
    <li>Nenhum usuário encontrado</li>
  }
</ul>
```

---

## 8. Cola rápida

```
{{ x }}               → mostra valor
[prop]="x"            → valor na propriedade (disabled, src, alt...)
(evento)="f()"        → reage a clique, digitação...
[(ngModel)]="x"       → input ↔ variável         (FormsModule)
{{ x | pipe }}        → formata na tela           (CommonModule)
{{ x | pipe:'cfg' }}  → pipe com configuração
{{ x | p1 | p2 }}     → encadeia pipes
```
