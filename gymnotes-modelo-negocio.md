# GymNotes — Modelo de negócio

O fluxograma representa a proposta de valor atual identificada no repositório. O modelo de receita não está definido como evidência no projeto analisado.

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
flowchart LR
    Usuario["Praticante de musculação"]
    Social["Amigos e comunidade"]

    subgraph Segmentos["Segmentos de usuários"]
        Intermediarios["Praticantes intermediários"]
        Objetivos["Emagrecimento, ganho ou recomposição"]
        Futuro["Academias e treinadores"]
    end

    subgraph Proposta["Proposta de valor"]
        Registro["Registro integrado"]
        Historico["Histórico e evolução"]
        Metas["Metas e projeções"]
        Rede["Compartilhamento social"]
    end

    subgraph Oferta["Experiência do produto"]
        Cadastro["Conta e perfil"]
        Treino["Treinos e cargas"]
        Nutricao["Refeições e macros"]
        Peso["Peso e objetivo"]
        Feed["Feed e amizades"]
    end

    subgraph Canais["Canais e acesso"]
        Web["Aplicação web responsiva"]
        Mobile["Navegação mobile"]
    end

    subgraph Dados["Ativos e operações"]
        Plataforma["Plataforma GymNotes"]
        Catalogos["Catálogos de exercícios e alimentos"]
        Indicadores["Carga, consumo e aderência"]
        Fotos["Fotos de treino e perfil"]
    end

    Usuario --> Segmentos
    Social --> Rede
    Segmentos --> Cadastro
    Cadastro --> Plataforma

    Plataforma --> Treino
    Plataforma --> Nutricao
    Plataforma --> Peso
    Plataforma --> Feed

    Treino --> Registro
    Nutricao --> Registro
    Peso --> Registro

    Registro --> Historico
    Historico --> Indicadores
    Peso --> Metas
    Metas --> Indicadores
    Feed --> Rede

    Rede --> Social
    Indicadores -->|"Percepção de progresso"| Usuario
    Usuario -->|"Novo registro, compromisso e retorno"| Plataforma
    Futuro -.->|"Expansão futura"| Plataforma

    Treino --> Web
    Nutricao --> Web
    Peso --> Mobile
    Feed --> Mobile

    Treino --> Catalogos
    Nutricao --> Catalogos
    Catalogos --> Registro
    Treino --> Fotos
    Cadastro --> Fotos

    Receita["Modelo de receita"]
    Receita -.->|"Não identificado no repositório"| Plataforma
```
