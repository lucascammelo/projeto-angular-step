# Aula 4 — Navegação e Rotas (versão explicada)

> Versão didática da [Aula 4 do professor](../aulas-professor/aula4.md), já com os nomes e pastas **do seu projeto**.
> Branch: `aula4-navegacao` · Código em `src/app/aula4/`

---

## 1. A ideia em uma frase

Até a aula 3, o app tinha **uma tela só**. Nesta aula ele passa a ter **várias páginas**, e o endereço do navegador (a URL) decide qual página aparece.

```
localhost:4200/home        → página Home
localhost:4200/contato     → página Contato
localhost:4200/produtos    → lista de produtos
localhost:4200/produto/2   → detalhe do produto 2
```

### Analogia: o app é um prédio

| No prédio | No Angular |
|---|---|
| O prédio | `App` (o componente raiz: `app.ts` + `app.html`) |
| O elevador, que fica sempre lá | o **header** (menu), que aparece em toda página |
| O andar onde você está | o `<router-outlet>`, onde a página atual aparece |
| O painel com a lista "andar → sala" | o `app.routes.ts` |
| Os botões do elevador | os links com `routerLink` |
| "Sala 2" escrito no botão | o **parâmetro** da rota (`/produto/2`) |

---

## 2. Como ficaram as pastas

```
src/app/
├── app.ts            ← componente raiz (tem o header e o router-outlet)
├── app.html
├── app.routes.ts     ← lista de rotas: qual URL abre qual página
└── aula4/
    ├── components/   ← pedaços de tela que se repetem (não são páginas)
    │   └── header/
    └── pages/        ← cada página que tem uma URL própria
        ├── home/
        ├── contato/
        ├── lista-produtos/
        └── detalhe-produto/
```

**`pages/` x `components/`:** uma *página* tem URL própria (`/contato`). Um *componente* é uma peça que vai dentro de páginas (o menu aparece em todas, mas não tem URL).

### Nomes do professor x seus nomes

O professor usa nomes em inglês. Os arquivos são os mesmos:

| Professor | Você |
|---|---|
| `pages/products` | `aula4/pages/lista-produtos` |
| `pages/product` | `aula4/pages/detalhe-produto` |
| `pages/contact` | `aula4/pages/contato` |
| `pages/home` | `aula4/pages/home` |
| `components/header` | `aula4/components/header` |

### Criando as pastas e arquivos

Você não cria os arquivos à mão. O `ng g c` (generate component) cria a pasta e os 4 arquivos:

```bash
ng g c aula4/pages/home
ng g c aula4/pages/contato
ng g c aula4/pages/lista-produtos
ng g c aula4/pages/detalhe-produto
ng g c aula4/components/header
```

Cada componente vem com: `.html` (o que aparece), `.ts` (dados e lógica), `.css` (visual), `.spec.ts` (testes, que você pode ignorar por enquanto).

---

## 3. Passo a passo

### Passo 1: a lista de rotas (`app.routes.ts`)

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // URL vazia (localhost:4200) → manda para /home
  // pathMatch: 'full' = só quando a URL for EXATAMENTE vazia
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // /home → carrega a página Home
  {
    path: 'home',
    // loadComponent = "lazy loading": o código da página só é baixado
    // quando alguém entra nela. Deixa o app mais leve.
    loadComponent: () => import('./aula4/pages/home/home').then((m) => m.Home),
  },

  { path: 'contato',
    loadComponent: () => import('./aula4/pages/contato/contato').then((m) => m.Contato) },

  { path: 'produtos',
    loadComponent: () =>
      import('./aula4/pages/lista-produtos/lista-produtos').then((m) => m.ListaProdutos) },

  // ":id" é uma VARIÁVEL na URL. /produto/1, /produto/2, /produto/50...
  // todas abrem a mesma página, e ela lê qual id veio.
  { path: 'produto/:id',
    loadComponent: () =>
      import('./aula4/pages/detalhe-produto/detalhe-produto').then((m) => m.DetalheProduto) },

  // '**' = qualquer URL que não está na lista acima → volta para /home
  // Precisa ser a ÚLTIMA rota, porque o Angular lê a lista de cima para baixo.
  { path: '**', redirectTo: 'home' },
];
```

> ⚠️ A apostila do professor tem `import { authGuard } from './guards/auth.guard';`. **Não coloque essa linha.** Esse arquivo não existe no seu projeto, e ela dá erro (veja a seção 5).

**Como ler o `loadComponent`:**
`import('./caminho/arquivo')` → "baixa esse arquivo" · `.then((m) => m.Home)` → "e dele pega a classe `Home`". O nome depois do `m.` precisa ser **igual** ao `export class` do arquivo.

### Passo 2: onde as páginas aparecem (`app.html` + `app.ts`)

```html
<!-- app.html -->

<!-- O menu fica FORA do router-outlet, então aparece em todas as páginas -->
<app-header></app-header>

<!-- Aqui dentro o Angular coloca a página da URL atual.
     Sem isso, a URL muda mas nada aparece na tela. -->
<router-outlet></router-outlet>
```

```ts
// app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './aula4/components/header/header';

@Component({
  selector: 'app-root',
  // Tudo que o app.html usa precisa estar aqui.
  // <router-outlet> → RouterOutlet   |   <app-header> → Header
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

> 🔑 **Regra de ouro do Angular moderno:** cada componente só conhece o que está nos **seus próprios** `imports`. Se o HTML usa algo que não está lá, dá erro de "isn't a known property" ou "is not a known element".

### Passo 3: o menu (`header`)

```html
<!-- aula4/components/header/header.html -->
<ul>
  <!-- routerLink troca de página SEM recarregar o site inteiro.
       (Um href comum recarregaria tudo do zero.) -->
  <li><a routerLink="/home">Home</a></li>
  <li><a routerLink="/contato">Contato</a></li>
  <li><a routerLink="/produtos">Produtos</a></li>
</ul>
```

```ts
// aula4/components/header/header.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',      // ← é esse nome que vai no app.html: <app-header>
  imports: [RouterModule],     // ← necessário para usar routerLink
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {}
```

### Passo 4: a lista de produtos (enviando o id)

```ts
// aula4/pages/lista-produtos/lista-produtos.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-lista-produtos',
  imports: [RouterModule],     // ← usa [routerLink] no HTML
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos {
  // Os dados que a tela vai mostrar.
  // Precisa ter itens (ou um tipo), senão o TypeScript não sabe
  // que cada produto tem "id" e "nome" (veja o erro 'never' na seção 5).
  produtos = [
    { id: 1, nome: 'Notebook' },
    { id: 2, nome: 'Teclado' },
    { id: 3, nome: 'Mouse' },
  ];
}
```

```html
<!-- aula4/pages/lista-produtos/lista-produtos.html -->
<ul>
  <!-- @for repete o <li> uma vez para cada produto da lista.
       track produto.id = como o Angular diferencia um item do outro. -->
  @for (produto of produtos; track produto.id) {

    <!-- [routerLink] com COLCHETES = o valor é calculado (é código, não texto fixo).
         ['/produto', produto.id] vira "/produto/1", "/produto/2"... -->
    <li [routerLink]="['/produto', produto.id]">{{ produto.nome }}</li>

  } @empty {
    <!-- @empty só aparece se a lista estiver vazia -->
    <li>Nenhum produto disponível</li>
  }
</ul>
```

**`routerLink` com e sem colchetes:**

| Forma | Quando usar |
|---|---|
| `routerLink="/home"` | o destino é sempre o mesmo (texto fixo) |
| `[routerLink]="['/produto', produto.id]"` | o destino muda conforme os dados |

### Passo 5: o detalhe do produto (lendo o id)

```ts
// aula4/pages/detalhe-produto/detalhe-produto.ts
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalhe-produto',
  imports: [],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto {
  // Vai guardar o id que veio na URL.
  // string | null: o Angular entrega texto ("2", não 2), ou null se não houver.
  public id: string | null = null;

  // ActivatedRoute = "informações sobre a rota em que estou agora".
  // Escrevendo no constructor, o Angular entrega pronto (injeção de dependência).
  constructor(private route: ActivatedRoute) {}

  // ngOnInit roda automaticamente quando a página abre.
  ngOnInit() {
    // snapshot = "foto" da URL neste momento
    // paramMap.get('id') = pega o valor do ":id" definido em app.routes.ts
    this.id = this.route.snapshot.paramMap.get('id');
    console.log('ID do produto selecionado na rota:', this.id);
  }
}
```

```html
<!-- aula4/pages/detalhe-produto/detalhe-produto.html -->
<!-- {{ id }} só funciona porque existe "id" no .ts -->
<p>Esta é a página de detalhes do produto {{ id }}</p>
```

O nome em `get('id')` tem que ser igual ao que está na rota: `'produto/:id'`. Se a rota fosse `'produto/:codigo'`, seria `get('codigo')`.

### Passo 6: testar

```bash
ng serve
```

1. Abra `http://localhost:4200`. Ele deve ir sozinho para `/home`.
2. Clique em **Produtos** no menu, e a lista aparece.
3. Clique em **Teclado**. A URL vira `/produto/2`, e a tela mostra "detalhes do produto 2".
4. Digite `localhost:4200/qualquercoisa`. Ele volta para `/home`, por causa da rota `**`.
5. Abra o console (F12 → Console) e veja o `console.log` do id.

### Passo 7: salvar no Git

```bash
git add .
git commit -m "aula 4 navegacao"
git push
```

---

## 4. Outras formas de passar dados entre páginas (teoria da aula)

O professor mostrou 4 formas. Nesta aula você usou a 1ª.

| Forma | Exemplo de URL | Para que serve |
|---|---|---|
| **Parâmetro de rota** | `/produto/2` | identificar *qual* item (id) |
| **Query params** | `/produtos?pagina=2&categoria=eletronicos` | filtros, busca, paginação |
| **State** | (não aparece na URL) | mandar um objeto inteiro temporariamente |
| **Service** | (não aparece na URL) | dados compartilhados por várias páginas |

**Navegar pelo TypeScript** (em vez de um link), por exemplo depois de salvar um formulário:

```ts
constructor(private router: Router) {}

irParaProdutos() {
  this.router.navigate(['/produtos']);                      // simples
  this.router.navigate(['/produto', 5]);                    // com parâmetro
  this.router.navigate(['/produtos'], { queryParams: { pagina: 2 } }); // com query params
}
```

**Resolver:** carrega os dados *antes* da página abrir, para ela não aparecer vazia por um instante.

---

## 5. Erros que aconteceram nesta aula (e por quê)

| Erro no terminal | Causa | Solução |
|---|---|---|
| `Cannot find module './guards/auth.guard'` | linha de import copiada da apostila, mas o arquivo não existe | apagar a linha do `authGuard` |
| `Can't bind to 'routerLink' since it isn't a known property of 'a'` | usou `routerLink` num componente sem `RouterModule` nos `imports` (no seu caso, HTML da lista colado no `app.html`) | `app.html` só com header + `<router-outlet>`, e `RouterModule` nos imports de quem usa link |
| `Property 'id' does not exist on type 'never'` | `produtos = []` vazio: o TypeScript não sabe o formato dos itens | colocar itens na lista ou o tipo: `produtos: { id: number; nome: string }[] = []` |
| `Property 'id' does not exist on type 'DetalheProduto'` | o HTML usa `{{ id }}`, mas o `.ts` não tem `id` | criar `public id` no `.ts` (Passo 5) |
| Link aparece mas não tem texto | `<a routerLink="/contato"></a>` sem nada entre as tags | escrever o texto: `<a ...>Contato</a>` |
| Clica em "Produtos" e volta para Home | faltava a rota `produtos` no `app.routes.ts`, e a `**` pegou | adicionar a rota |

---

## 6. Cola rápida

```
app.routes.ts          → URL → qual página
<router-outlet>        → onde a página aparece
routerLink="/x"        → link fixo
[routerLink]="[...]"   → link calculado (com id)
'produto/:id'          → rota com variável
ActivatedRoute         → ler a variável da URL
Router.navigate()      → navegar pelo código
imports: [...]         → tudo que o HTML do componente usa
```

## 7. Dever de casa

Criar a rota `/painel-adm`:

```bash
ng g c painel-adm
```

E no `app.routes.ts` (antes da rota `**`):

```ts
{ path: 'painel-adm',
  loadComponent: () => import('./painel-adm/painel-adm').then((m) => m.PainelAdm) },
```

Bônus: adicionar um link "Painel" no header.

---

## 9. Exemplos extras do professor (dados vindos da internet)

Depois do passo a passo, o professor mostrou como buscar produtos **de uma API de verdade** (Fake Store API) em vez de escrever a lista à mão. Para isso ele usou um **service**.

### O que é um service

Uma classe **sem tela** que só faz trabalho (ex: buscar dados). Fica separada para que **várias páginas** possam usar a mesma lógica.

**Analogia:** o componente é o **garçom** (fala com o cliente, mostra as coisas), e o service é a **cozinha** (prepara o que foi pedido). O garçom não cozinha, ele pede para a cozinha.

### Criar o service

```bash
ng g s aula4/servicos/products --type=service
# g s = generate service
# --type=service = cria "products.service.ts" com a classe "ProductsService"
#                  (sem isso, o Angular novo cria só "products.ts")
```

### Passo extra 1: liberar o HttpClient (`app.config.ts`)

```ts
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),   // ← sem isso: erro "No provider for HttpClient"
  ],
};
```

> O print do professor não mostrava essa parte, mas ela é obrigatória.

### Passo extra 2: o service (`aula4/servicos/products.service.ts`)

```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

// providedIn: 'root' = um só service para o app inteiro,
// entregue a qualquer componente que pedir no constructor.
@Injectable({ providedIn: 'root' })
export class ProductsService {
  private publicUrl: string = 'https://fakestoreapi.com/products';

  // pede o HttpClient ao Angular (injeção de dependência)
  constructor(private http: HttpClient) {}

  // GET = "me dá os dados desse endereço"
  buscarProdutos() {
    return this.http.get(this.publicUrl);
  }
}
```

### Passo extra 3: a página usa o service (`lista-produtos.ts`)

```ts
import { ProductsService } from '../../servicos/products.service';
// ../../ = sobe duas pastas (lista-produtos → pages → aula4) e entra em servicos

export class ListaProdutos {
  // pede o service ao Angular
  constructor(public productsService: ProductsService) {}

  produtos = [ /* lista escrita à mão, ainda é ela que aparece na tela */ ];

  // roda sozinho quando a página abre
  ngOnInit() {
    this.fetchProducts();
  }

  fetchProducts() {
    // .subscribe = "QUANDO a resposta chegar, rode isto"
    this.productsService.buscarProdutos().subscribe((data) => {
      console.log(data);   // F12 → Console para ver os produtos da API
    });
  }
}
```

### O caminho completo

```
página abre → ngOnInit → fetchProducts → service.buscarProdutos()
→ HttpClient faz GET na fakestoreapi → (espera...) → resposta chega
→ subscribe roda → console.log(data)
```

### Por que `.subscribe`?

Buscar na internet **demora**. O `http.get` não devolve os produtos na hora: devolve um **Observable**, que é uma "promessa de aviso". Funciona como fazer um pedido no balcão e receber um pager: o `.subscribe` é você dizendo "quando o pager tocar, faça isto". Sem `.subscribe`, **a requisição nem é feita**.

> **Próximo passo provável:** trocar a lista escrita à mão pelos dados da API (`this.produtos = data`). Na Fake Store API cada produto tem `title`, não `nome`, então o HTML também vai mudar.
