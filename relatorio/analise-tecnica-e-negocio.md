# GymNotes - Analise Tecnica e de Negocio

**Data da analise:** 20 de novembro de 2026  
**Versao analisada:** repositorio na branch atual  
**Commit de referencia:** `320551f`

## 1. Resumo executivo

O GymNotes e um produto web voltado a pessoas que praticam musculacao e desejam registrar treinos, acompanhar nutricao, definir objetivos corporais e compartilhar progresso. O projeto ja oferece um produto funcional de ponta a ponta, com frontend responsivo, API REST, banco PostgreSQL, autenticacao JWT, catalogos, feed social e upload de fotos.

O principal valor do produto esta na integracao entre tres dados que normalmente ficam separados: carga e series realizadas, consumo de calorias/macronutrientes e evolucao de peso. Essa integracao permite analisar aderencia e retorno ao objetivo em uma unica experiencia.

Do ponto de vista tecnico, a base esta bem organizada em camadas frontend/backend e com migracoes versionadas. Os principais riscos sao operacionais e de maturidade: falta de evidencias de ambiente de producao automatizado, cobertura concentrada em testes unitarios de servico, ausencia de rota de renovacao de JWT, politica de privacidade/moderacao ainda nao documentada e falta de validacao de tamanho e formato de alguns dados pelo backend.

## 2. Contexto e finalidade

O projeto busca resolver dois problemas recorrentes:

1. **Fragmentacao de registros:** treino, refeicoes e peso costumam ficar em aplicativos diferentes ou em anotacoes soltas.
2. **Baixa continuidade:** sem historico e metas visiveis, torna-se mais dificil manter consistencia e perceber progresso.

O README posiciona o produto como diario digital de treino e nutricao, com acompanhamento em computador ou celular. A interface foi pensada para uso em academia: tema escuro, navegacao adaptada e informacoes diretas.

### Publico-alvo

- Praticantes intermediarios que precisam acompanhar cargas e volume.
- Pessoas em processo de emagrecimento, ganho de massa ou recomposicao corporal.
- Usuarios que se motivam com rede social pequena e publica.
- Academias ou treinadores que possam futuramente acompanhar clientes, caso o produto evolua nessa direcao.

### Proposta de valor

- Registrar treinos com exercicios, series, carga, repeticoes e tecnicas.
- Consultar historico e evolucao por exercicio.
- Registrar refeicoes e calcular calorias e macronutrientes.
- Definir metas de peso e acompanhar consumo, pesagens e frequencia planejada.
- Compartilhar publicacoes publicamente ou no feed de amigos.

## 3. Visao geral da arquitetura

```text
Navegador / dispositivo mobile
        |
        | HTTPS, Axios, React Query
        v
Next.js 16 - frontend e rotas internas
        |
        | REST /api/v1
        v
Spring Boot 3.5 - controllers, seguranca e regras de negocio
        |
        | JPA / Hibernate
        v
PostgreSQL

Vercel Blob - fotos publicas
Flyway - versionamento do banco
Swagger/OpenAPI - documentacao da API
WebSocket - dependencia presente
```

### Frontend

- Next.js 16.4.3/16.4.6
- React 19.3
- TypeScript
- Tailwind CSS
- TanStack React Query
- Axios
- Framel Motion
- Lucide React
- Vercel Blob para fotos

As paginas sao organizadas no App Router. O acesso a dados e abstraido em hooks por dominio, enquanto o cliente HTTP central configura base URL, timeout e JWT.

### Backend

- Java 25
- Spring Boot 3.5.16
- Spring Web, Data JPA, Security, Validation e WebSocket
- PostgreSQL
- Flyway
- JWT Java (Auth0)
- Lombok
- SpringDoc OpenAPI

A aplicacao segue uma separacao convencional: controller, DTO, service, repository e domain. Os dominios principais sao autenticacao, usuarios, treinos, nutricao, objetivo/progresso e social.

### Implantacao

- Backend conteinerizado por Docker com Java 25.
- Perfil Spring `prod`.
- Frontend preparado para Next.js/Vercel.
- Fotos via Vercel Blob.
- Variaveis de ambiente para banco, CORS e JWT.

Nao ha compose de ambiente completo nem pipeline CI/CD versionado identificado nesta analise.

## 4. Funcionalidades do produto

### 4.1 Contas e perfil

- Cadastro por nome de usuario, nome de exibicao e email.
- Login por identificador ou email.
- Hash de senha BCrypt.
- Perfil com nome, username, foto e biografia.
- Busca e apresentacao de usuarios.
- Papel `USER` e `SUPER_ADMIN`.

### 4.2 Treinos

- Criacao e edicao de fichas de treino.
- Catalogo paginado de exercicios.
- Grupo muscular principal e grupos secundarios.
- Tipos de equipamento e tecnicas de serie.
- Series normais, drop set, bi-set, super set, tri-set, rest-pause e serie gigante.
- Suporte a repeticoes/carga e a duracao/distancia para cardio.
- Sessao realizada com data inicial/final, notas e foto.
- Historico cronologico.
- Evolucao por exercicio com carga maxima, repeticoes na carga maxima e volume.
- Publicacao ou privacidade de sessoes no feed.

### 4.3 Nutricao

- Catalogo pesquisavel de alimentos.
- Cadastro de novo alimento.
- Registro de refeicoes por tipo.
- Quantidades em gramas com calculo proporcional de calorias e macros.
- Resumo diario por calorias, proteinas, carboidratos e gorduras.
- Editar, arquivar ou excluir refeicoes.

### 4.4 Objetivo e progresso

- Objetivos de perda de peso, ganho de massa ou recomposicao corporal.
- Dados biologicos e nivel de atividade para estimar calorias.
- Peso atual, peso-alvo e prazo.
- Dias planejados de treino por semana.
- Historico de peso.
- Consumo diario registrado.
- Projecoes de ritmo e prazo.
- Treinos realizados nos ultimos sete dias.

As formulas sao estimativas e nao substituem orientacao profissional.

### 4.5 Rede social

- Feed global e feed de amigos.
- Busca por texto nas publicacoes.
- Likes com toggle.
- Comentarios.
- Solicitacao, aceite e recusa de amizade.
- Lista de amigos e solicitacoes recebidas.
- Arquivar ou excluir publicacoes proprias.

## 5. Modelo de dados

As migracoes Flyway representam dez evolucoes do esquema.

Entidades centrais:

- `users`
- `friendships`
- `workout_plans`
- `workout_plan_sets`
- `exercises`
- `exercise_secondary_muscle_groups`
- `workout_sessions`
- `workout_sets`
- `foods`
- `meal_logs`
- `meal_items`
- `feed_interactions`
- `nutrition_goals`
- `weight_entries`

### Principais relacoes

- Usuario possui planos, sessoes, metas, pesagens e refeicoes.
- Plano possui exercicios planejados e series.
- Sessao possui series realizadas e pode referenciar um plano.
- Refeicao possui itens associados ao catalogo de alimentos.
- Publicacao pode receber likes/comentarios.
- Amizade liga solicitante e destinatario.

O esquema possui chaves estrangeiras, cascatas para dados dependentes, restricoes para status e integridade de valores, UUIDs e indices em colunas frequentes. O uso de `ddl-auto: validate` impede que Hibernate crie ou altere o esquema automaticamente.

## 6. API

Existem 36 endpoints mapeados nos cinco controllers.

| Dominio | Exemplos de operacoes |
|---|---|
| Auth | registro e login |
| Usuarios | obter e atualizar perfil |
| Treinos | fichas, catalogo, sessoes, historico e progresso |
| Nutricao | metas, peso, alimentos, refeicoes e resumo diario |
| Social | amizades, feed, busca e interacoes |

A API usa `/api/v1`, DTOs, validacao com Jakarta Validation e respostas padronizadas para erros. Swagger/OpenAPI esta habilitado em ambiente de desenvolvimento.

Pontos positivos:

- Separacao clara dos contratos.
- Operacoes sensiveis vinculadas ao principal autenticado.
- Paginacao em buscas.
- Códigos HTTP adequados em muitas operacoes.
- DTOs reduzem a exposicao direta das entidades JPA.

Pontos de evolucao:

- O refresh token nao possui rota de renovacao.
- Falta protecao operacional para Swagger em producao.
- Ausencia de rate limiting em login e endpoints publicos.
- Nenhuma evidencia de versionamento de respostas ou estrategia de deprecacao.
- Nao foi identificado CORS dinâmico por ambiente além da configuracao de lista.

## 7. Seguranca

### Controles presentes

- Spring Security com sessao stateless.
- JWT no header `Authorization: Bearer`.
- Senhas com BCrypt.
- CSRF desabilitado, coerente com API stateless.
- CORS configuravel por ambiente.
- Endpoints autenticados por padrao.
- `/api/v1/auth/**`, documentacao e WebSocket permitidos sem autenticacao.
- Papel `SUPER_ADMIN` preparado para `/api/v1/admin/**`.
- Validacao de entrada por DTO.
- Tratamento centralizado de erros.
- Upload valida autenticacao, tipo JPEG, assinatura de arquivo e tamanho.

### Riscos e lacunas

- Tokens de acesso e refresh ficam no `localStorage`, aumentando impacto caso o frontend seja comprometido por XSS.
- Nao foi encontrada troca de refresh token por novo access token.
- Secrets possuem valores locais padrao no application.yml; o deploy precisa sobrescre-los obrigatoriamente.
- Nao foram identificados testes de autorizacao de todos os endpoints.
- Nao foram identificadas auditorias, logs estruturados, revogacao de tokens ou rotacao de segredo.
- Upload publico via Vercel Blob pode exigir politicas adicionais de privacidade e limpeza.
- Comentarios e nomes podem exigir moderacao e limites de tamanho no produto de producao.
- Falta de rate limiting pode facilitar abuso em login e buscas.

## 8. Qualidade de software

### Validacoes executadas

- Backend: `mvn test`
- Resultado: 15 testes, 0 falhas, 0 erros.
- Frontend: `npm run build`
- Resultado: build de producao concluido e TypeScript validado.
- Frontend: `npm run lint`
- Resultado: nenhuma violacao encontrada.

### Cobertura identificada

Os testes backend existentes estao concentrados em:

- `UserPrincipal`
- `AuthService`
- `NutritionGoalService`
- `SocialService`
- `WorkoutService`

Nao foram encontrados testes de controller, integracao com PostgreSQL, Flyway ou seguranca HTTP.

### Ponto positivo

O projeto possui testes unitarios reais com Mockito para regras de dominio. A separacao de services permite evolucao sem acoplamento direto da API.

### Lacunas

- Nao ha evidencia de cobertura de frontend com testes de componentes ou E2E.
- O smoke test vivo existe no package.json, mas nao foi executado nesta analise sem ambiente externo.
- Nao foram identificadas metricas de cobertura, mutacao ou testes de carga.
- Faltam testes de migracao em banco limpo.
- Faltam testes de concorrencia em amizades, curtidas e registro diario.

## 9. Experiencia e interface

O frontend atende bem o repositorio como um produto mobile-first:

- Navegacao inferior em telas menores.
- Paginas por treinos, nutricao, objetivo, feed e perfil.
- React Query gerencia cache e invalidacoes apos mutacoes.
- Axios centraliza autenticacao e expiracao de sessao.
- Build gera todas as rotas principais com sucesso.

Pontos de risco de UX:

- Dependencia intensa de `localStorage` para reconstrucao da sessao.
- Falta de estados mais robustos para erro de rede em todas as acoes.
- Acesso a recursos protegidos parece depender da UI redirecionar ou da API negar.
- A pagina `/` pode funcionar como redirecionamento ou apresentacao; precisa ser validada com uso real.
- Os textos e formula nutricional podem criar expectativas clinicas sem consentimentos ou avisos claros.

## 10. Modelo de negocio

Nao esta implementada uma etapa de monetizacao ou plano comercial no repositorio. A melhor leitura atual e de **produto de validacao de mercado** ou MVP premium em evolucao.

### Segmentos clientes

1. Usuario individual praticante de academia.
2. Atletas amadores que procuram auto-coaching.
3. Personal trainers e academias.
4. Comunidades fitness e grupos corporativos.

### Proposta potencial de preco

- **Freemium:** historico basico, ficha simples e feed.
- **Premium individual:** nutricao detalhada, planos, exportacao e analytics avancado.
- **Profissional:** clientes, acompanhamento de prescricao e comunicacao.
- **Academia:** licencas em lote, branding e integracao administrativa.

### Metricas que o produto deve acompanhar

- Cadastro concluido.
- Primeiro treino registrado.
- Primeira refeicao registrada.
- Usuarios ativos semanalmente.
- Retencao D7, D30 e D90.
- Treinos por usuario por semana.
- Dias nutricionais registrados.
- Taxa de publicacao no feed.
- Aceite de amizade e interacoes.
- Conversao para plano pago.
- Churn e motivo de cancelamento.
- Tempo ate primeiro valor entregue.

### Economia potencial

O custo maior tende a estar em infraestrutura de banco, aplicacao, armazenamento de fotos e suporte. A integracao com treino e nutricao cria valor recorrente; a rede social cria efeito de rede, mas aumenta custos de moderacao e privacidade.

O modelo mais seguro inicialmente e de assinaturas recorrentes, evitando propaganda agressiva em um app relacionado a saúde e imagem corporal.

## 11. Analise SWOT

### Forcas

- Produto completo em tres modulos integrados.
- Design mobile-first.
- Arquitetura modular clara.
- Banco relacional com integridade.
- Catalogos e migracoes ja estruturados.
- API documentada por anotacoes OpenAPI.
- Build frontend e testes backend validados.

### Fraquezas

- Monetizacao ainda nao definida.
- Refresh JWT incompleto.
- Cobertura automatizada limitada.
- Falta de observabilidade.
- Sem deploy automatizado identificado.
- Algumas calculos nutricionais precisam stronger product disclaimers.
- Dependencia de componentes externos e armazenamento nao versionado.

### Oportunidades

- Exportacao de PDF/relatorios.
- Integração com smartwatches e aplicativos de saúde.
- Planos inteligentes por IA ou recomendacoes assistidas.
- Compartilhamento com personal trainer.
- Programas por academias.
- Gamificacao de consistencia sem pressionar imagem corporal.
- Importacao de codigo de barras ou OCR de rotulos.
- Aplicativo PWA ou mobile nativo.

### Ameacas

- Concorrencia de aplicativos consolidados de treino e nutricao.
- Incerteza na precisao de metas caloricas.
- Riscos de privacidade e exposicao de fotos corporais.
- Custos de armazenamento e moderacao conforme crescimento.
- Dificuldade de retencao sem notificaçao e habit loop consistente.
- Responsabilidade de aconselhamento de saude.

## 12. Riscos prioritarios

| Prioridade | Risco | Impacto | Acao recomendada |
|---|---|---|---|
| Alta | Sessao sem renovacao segura | Usuarios perdem sessao apos 24h | Implementar refresh rotativo com cookie HttpOnly ou endpoint seguro |
| Alta | Falta de testes HTTP/banco/E2E | Regressao em autenticacao e regras centrais | Adicionar testes de integracao e smoke em CI |
| Alta | Variaveis secretas e falta de pipeline | Deploy inconsistente ou vazamento | Criar pipeline, secret scanning e ambiente staging |
| Alta | Privacidade do feed e fotos | Exposicao indevida | Definir visibilidade, relatorios, bloqueio e retencao |
| Media | Moderação inexistente | Conteudo abusivo | Adicionar filtros, denuncia e processo de revisao |
| Media | Sem observabilidade | Falha dificil de diagnosticar | Logs estruturados, tracing e metricas |
| Media | Custo de fotos | Aumento repentino de custo | Limites por plano, cleanup e lifecycle policy |
| Media | Precisao nutricional | Decisoes de usuario | Fontes verificadas, avisos e revisao profissional |
| Baixa/Média | Dependencia de WebSocket sem uso aparente | Complexidade sem entrega | Remover ou implementar notificacoes em tempo real |

## 13. Recomendacoes tecnicas por horizonte

### 0 a 30 dias

- Adicionar CI para backend test, frontend build, lint e migrations.
- Criar ambiente staging.
- Implementar refresh token ou remover sua emissao se nao houver uso imediato.
- Trocar `localStorage` por cookie seguro HttpOnly para o modelo ideal de autenticacao.
- Definir limites de taxa em login, cadastro e upload.
- Incluir health check e logs estruturados.
- Criar testes de controller e seguranca.
- Documentar setup local completo.

### 31 a 90 dias

- Criar testes E2E dos fluxos de login, treino, nutricao e feed.
- Substituir service de upload ou fortalecer validacao server-side.
- Adicionar observabilidade: correlacao de requisicao, erros e latencia.
- Implementar auditoria basica de alteracoes publicadas.
- Introduzir testes de banco com PostgreSQL e Flyway.
- Criar termos, privacidade e consentimento para dados pessoais.
- Implementar notificacoes de amizade e interacoes.
- Medir funil de ativacao e retencao.

### 91 a 180 dias

- Avaliar backend para confirmar eventos em tempo real ou remover WebSocket.
- Criar modo profissional com clientes e planos.
- Adicionar sincronizacao com vestiveis.
- Criar exportacao de progresso.
- Avaliar IA como assistente, nunca como substituto de profissional.
- Incluir multilinguagem e internacionalizacao.
- Preparar plano de escalabilidade e cache somente apos metricas comprovadas.

## 14. Roadmap de produto sugerido

### Produto base

- Melhorar onboarding para primeira sessao e primeira refeicao.
- Facilitar retomar carga anterior.
- Mostrar resumo semanal de aderencia.
- Permitir restaurar ou arquivar mais categorias.
- Melhorar busca e qualidade dos catalogos.

### Diferenciadores

- Relatorio integrado de treino, alimentacao e peso.
- Evolucao visual por exercicio.
- Insights explicaveis de consistencia.
- Integracao com treinador.
- Metas semanais e lembretes contextuais.

### Monetizacao

- Plano gratuito com limites de historico e recursos.
- Plano premium individual com analytics e sincronizacao.
- Plano profissional para acompanhamento de clientes.
- Plano academias com gerenciamento centralizado.

## 15. Indicadores de decisao

Antes de escalar, o produto deve provar:

- Pelo menos um usuario em quatro registra atividade em quatro semanas.
- Acoes de treino e nutricao acontecem na semana seguinte ao cadastro.
- A rede social aumenta permanencia sem dominar o registro principal.
- Usuarios retornam mais apos visualizarem progresso.
- O custo por usuario ativo permanece previsivel.
- Nenhuma falha critica de privacidade ou integridade de dados.

## 16. Conclusao

O GymNotes ja ultrapassa o estado de prototipo isolado: possui backend, banco versionado, interface completa e funcionalidades integradas de treino, nutricao e social. A arquitetura atual permite evolucao controlada e apresenta boa separacao de responsabilidades.

A principal oportunidade nao esta em adicionar mais modulos imediatamente, mas em transformar o MVP em produto confiavel: renovar autenticação, melhorar testes, instrumentar observabilidade, estabelecer privacidade e provar uso recorrente.

Com essas bases, o produto pode crescer em duas direcoes complementares: uso individual por assinatura e acompanhamento profissional para academias e treinadores. A prioridade comercial deve ser ativacao e retencao; a prioridade tecnica deve ser seguranca e confiabilidade.
