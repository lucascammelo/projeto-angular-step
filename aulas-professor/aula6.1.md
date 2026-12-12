---
title: "Aula 6.1: Conteúdo Extra - Guardião de Rotas com Token JWT e Permissões da      API"
source: "https://professorfabio.site/step/angular/aula6.1.html"
author:
published:
created: 2026-11-28
description:
tags:
  - "clippings"
---
## O que vamos aprender?

Nesta aula extra, vamos evoluir o conceito de Route Guards.

Agora, ao invés de apenas verificar se existe um token no localStorage, vamos trabalhar com autenticação real utilizando API.

### O que iremos fazer?

- Fazer login em uma API
- Receber token JWT
- Salvar token no localStorage
- Buscar usuário autenticado
- Verificar permissões do usuário
- Proteger rotas com guards

## API utilizada

Vamos utilizar a API pública **DummyJSON Auth API**.

Documentação:

```markup
https://dummyjson.com/docs/auth
```

## Fluxo da aplicação

```markup
Login → API retorna token →
Token salvo →
Guard verifica token →
Guard busca usuário →
Guard verifica role/permissão →
Acesso liberado ou bloqueado
```

## Estrutura que iremos criar

```markup
services/
 ├── auth.service.ts

guards/
 ├── auth.guard.ts
 ├── admin.guard.ts
```

## Passo a Passo - Trabalhando com Guard e Permissões vindas da API

### Passo 0 — Criar branch

Crie uma nova branch baseada na branch **aula6-guards**.

No terminal execute:

```bash
git fetch
git checkout aula6-guards
git checkout -b aula6.1-guards-api
```

### Passo 1 — Criar service de autenticação

No terminal execute:

```bash
ng g service services/auth
```

### Passo 3 — Atualizar AuthService

No arquivo `auth.ts`:

```typescript
import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private http = inject(HttpClient);

  api = 'https://dummyjson.com/auth';

  login(username: string, password: string) {

    return this.http.post(
      `${this.api}/login`,
      {
        username,
        password
      }
    );
  }

  getMe() {

    const token = localStorage.getItem('token');

    return this.http.get(
      `${this.api}/me`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }
}
```

### Passo 4 — Criar página de login

No terminal digite o seguinte comando:

```bash
ng g c login
```

Agora no arquivo `login.ts` coloque o código abaixo:

```typescript
import { Component, inject } from '@angular/core';

import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private authService = inject(Auth);

  login() {

    this.authService.login(
      'emilys',
      'emilyspass'
    ).subscribe((response: any) => {

      localStorage.setItem(
        'token',
        response.accessToken
      );

      alert('Login realizado!');
    });
  }
}
```

Por fim, no arquivo `login.html` coloque o código abaixo:

```html
<button (click)="login()">Fazer Login</button>
```

### Passo 5 — Atualizar o Auth Guard

No arquivo `auth-guard.ts` coloque o código abaixo:

```typescript
import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  const token = localStorage.getItem('token');

  if (!token) {

    router.navigate(['/login']);

    return false;
  }

  return true;
};
```

### Passo 6 — Criar Guard de Permissão

Agora vamos criar um guard responsável por verificar se o usuário é administrador.

```bash
ng g guard guards/admin
```

**Escolha a opção `CanActivate`**

Agora atualize o arquivo `admin-guard.ts`com o seguinte código:

```typescript
import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { map, catchError, of } from 'rxjs';

import { Auth } from '../services/auth';

export const adminGuard: CanActivateFn = () => {

  const authService = inject(Auth);

  const router = inject(Router);

  return authService.getMe().pipe(

    map((user: any) => {

      if (user.role === 'admin') {

        return true;
      }

      router.navigate(['/produtos']);

      return false;
    }),

    catchError(() => {

      router.navigate(['/login']);

      return of(false);
    })
  );
};
```

### Como esse guard funciona?

- Verifica se existe token
- Busca o usuário autenticado na API
- Verifica a role do usuário
- Libera ou bloqueia acesso

### Passo 7 — Aplicar os guards nas rotas

Agora no arquivo `app.routes.ts` atualize para o seguinte código:

```typescript
import { Routes } from '@angular/router';

import { authGuard } from './guards/auth-guard';

import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [

  {
    path: 'login',

    loadComponent: () =>
      import('./login/login').then(
        (m) => m.Login
      ),
  },

  {
    path: 'produtos',

    loadComponent: () =>
      import('./pages/lista-produtos/lista-produtos').then(
        (m) => m.ListaProdutos
      ),
  },

  {
    path: 'painel-adm',

    loadComponent: () =>
      import('./painel-adm/painel-adm').then(
        (m) => m.PainelAdm
      ),

    canActivate: [
      authGuard,
      adminGuard
    ]
  },

  {
    path: '**',
    redirectTo: 'produtos',
  }
];
```

### Passo 8 — Rodar aplicação

```bash
ng serve
```

### Teste 1 — Sem login

Acesse a rota `/painel-adm` sem possuir token salvo.

Resultado esperado:

- Usuário redirecionado para login

### Teste 2 — Usuário sem permissão

Faça login com um usuário que não seja administrador.

Resultado esperado:

- Usuário redirecionado para /produtos

### Teste 3 — Usuário administrador

Faça login com usuário administrador.

Resultado esperado:

- Acesso liberado para /painel-adm

### Último Passo — Subindo para o Git

```bash
git add .
git commit -m "aula 6.1 guards api"
git push
```

## Dever de Casa

### Criar Guard para usuários comuns

Crie um guard chamado `userGuard`.

Esse guard deve permitir acesso apenas para usuários com:

```typescript
role === 'user'
```

Caso o usuário não possua essa permissão, ele deve ser redirecionado para a página de produtos.

**Gabarito:**

Crie o arquivo `user.guard.ts`

```typescript
import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { map, catchError, of } from 'rxjs';

import { AuthService } from '../services/auth.service';

export const userGuard: CanActivateFn = () => {

  const authService = inject(AuthService);

  const router = inject(Router);

  return authService.getMe().pipe(

    map((user: any) => {

      if (user.role === 'user') {

        return true;
      }

      router.navigate(['/produtos']);

      return false;
    }),

    catchError(() => {

      router.navigate(['/login']);

      return of(false);
    })
  );
};
```