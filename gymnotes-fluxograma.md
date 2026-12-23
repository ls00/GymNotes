# GymNotes — Fluxograma do projeto

```mermaid
---
config:
  theme: base
  themeVariables:
    primaryColor: "#ececec"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#4f5d75"
    lineColor: "#4f5d75"
    secondaryColor: "#f5f5f5"
    tertiaryColor: "#ffffff"
---
flowchart TD
    Usuario([Usuário do GymNotes])

    subgraph Frontend["Frontend · Next.js 16"]
        Navegacao["Páginas e componentes"]
        Autenticacao["Login ou cadastro"]
        ReactQuery["React Query"]
        Axios["Axios /api/v1"]
    end

    subgraph Backend["Backend · Spring Boot 3.5"]
        Security["Spring Security + JWT"]
        Controllers["Controllers REST"]
        Services["Serviços de domínio"]
        Repositories["Repositories JPA"]
        Flyway["Flyway"]
    end

    subgraph Modulos["Domínios do produto"]
        Treino["Treinos e exercícios"]
        Nutricao["Nutrição e refeições"]
        Objetivo["Objetivos e progresso"]
        Social["Amizades e feed"]
        Perfil["Perfil e usuários"]
    end

    subgraph Dados["Persistência e mídia"]
        Postgres[(PostgreSQL)]
        Blob["Vercel Blob"]
    end

    Usuario --> Navegacao
    Navegacao --> Autenticacao
    Autenticacao --> Axios
    Navegacao --> ReactQuery
    ReactQuery --> Axios
    Axios -->|"HTTPS + Bearer JWT"| Security
    Security -->|"Token válido"| Controllers
    Security -->|"Acesso negado"| Resposta401["401 não autorizado"]
    Resposta401 -->|"Limpar sessão"| Autenticacao

    Controllers --> Services
    Services --> Treino
    Services --> Nutricao
    Services --> Objetivo
    Services --> Social
    Services --> Perfil

    Treino --> Repositories
    Nutricao --> Repositories
    Objetivo --> Repositories
    Social --> Repositories
    Perfil --> Repositories

    Repositories --> Postgres
    Flyway -->|"Valida e aplica migrações"| Postgres
    Treino -->|"Upload autorizado"| Blob
    Perfil -->|"Foto de perfil"| Blob

    Postgres -->|"Entidades JPA"| Repositories
    Repositories --> Services
    Services --> Controllers
    Controllers -->|"JSON"| Axios
    Axios --> Navegacao
```
