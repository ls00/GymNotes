# Documento simulado do Relatorio de Extensao

**Projeto:** GymNotes - Diario digital de treino e nutricao  
**Curso:** Analise e Desenvolvimento de Sistemas  
**Turma:** GTADSI53A - 5o Semestre A  
**Integrante:** Lukas Rocha  
**Edicao:** InovaTec - Criatividade e Tecnologia - 2026/2  
**Periodo observado no sistema:** 19/08/2026 a 10/11/2026  
**Local informado:** Sao Paulo - SP

Este documento simula o conteudo necessario para preencher o Relatorio de Extensao no BenServer. Os textos e dados a seguir devem ser conferidos antes do envio real. Itens marcados como **[CONFIRMAR]** nao possuem informacao suficiente no material atual.

---

## 1. Dados gerais do projeto

### Titulo

GymNotes - Diario digital de treino e nutricao

### Resumo

Projeto de extensao voltado ao desenvolvimento e validacao do GymNotes, uma plataforma digital para registro de treinos, acompanhamento nutricional, metas de peso e compartilhamento de progresso. A iniciativa integrou conversas com usuarios, levantamento de necessidades, apresentacao da proposta, teste prático da interface e coleta de feedback em ambiente de academia.

### Endereco/local

Sao Paulo - SP

### Cidade

Sao Paulo

### UF

SP

---

## 2. Publico-alvo

### Descricao sugerida

Praticantes de musculacao e profissionais ou usuarios de academia que realizam a organizacao de treinos, acompanham carga, repeticoes e informacoes nutricionais no ambiente esportivo.

### Participante externo sugerido

- Nome completo: **[CONFIRMAR]**
- Vinculo: **profissional ou usuario de academia**
- Instituicao/local: **academia utilizada na apresentacao**
- Cidade: **Sao Paulo**
- UF: **SP**
- E-mail ou contato: **[CONFIRMAR]**
- Relacao com o projeto: participacao na apresentacao, teste da interface e avaliacao da solucao

### Justificativa da escolha

O publico-alvo foi escolhido por utilizar rotinas de musculacao e por ter necessidade real de organizar fichas de treino, cargas, repeticoes e acompanhamento nutricional. A observacao em ambiente de academia permitiu identificar dificuldades de uso e necessidades que podem ser incorporadas ao produto.

---

## 3. Início com o publico-alvo

### Tipo de atividade registrado

Reuniao de alinhamento com o publico-alvo

### Periodo

- Inicio: 19/08/2026
- Fim: 19/08/2026
- Horas registradas no material atual: 8h

### Descricao curta

Contato inicial com profissionais e usuarios de academia para entender a necessidade de organizacao dos treinamentos e coleta das primeiras exigencias do sistema.

### Conteudo detalhado

- Contato inicial com o publico-alvo em ambiente de academia.
- Conversa sobre a dificuldade de realizar anotacoes soltas durante a pratica de treino.
- Levantamento de necessidades relacionadas a fichas de treino, cargas, repeticoes e exercicios.
- Apresentacao preliminar da ideia do GymNotes.
- Identificacao de requisitos funcionais e nao funcionais.
- Documentacao das necessidades observadas para orientar o desenvolvimento.

### Evidencia inicial

Foto de encontro presencial com o integrante Lukas Rocha e o publico-alvo.

### Legenda sugerida

> Encontro presencial realizado em 19/08/2026 em Sao Paulo. Lukas Rocha conversou com o publico-alvo em ambiente de academia para compreender as necessidades relacionadas ao registro de treinos, cargas, repeticoes e nutriçao, apresentando a proposta inicial do GymNotes.

### Arquivo sugerido

- `WhatsApp Image 2026-11-19 at 21.24.11.jpeg`

---

## 4. Desenvolvimento do projeto

### 4.1 Codificacao e desenvolvimento de funcionalidades

- Horas simuladas no sistema atual: 10h
- Evidencias: capturas do frontend ou repositorio

#### Descricao curta

Implementacao das principais funcionalidades de interface e fluxo de cadastro de treinos.

#### Conteudo detalhado

Foram implementados componentes relacionados ao cadastro e visualizacao de fichas, exercicios, series, repeticoes e cargas. A interface foi desenvolvida para uso em dispositivo mobile e computador, com navegacao adaptada ao contexto de academia.

#### Legenda sugerida

> Capturas ou registros do desenvolvimento da interface do GymNotes, demonstrando a implementacao das telas de fichas de treino e organizacao dos exercicios.

---

### 4.2 Desenvolvimento do backend e APIs

- Horas simuladas no sistema atual: 30h
- Evidencias: diagramas, codigo ou capturas da API

#### Descricao curta

Implementacao da API e das regras de dominio do sistema.

#### Conteudo detalhado

Foram desenvolvidos endpoints de autenticacao, usuarios, perfis, treinos, nutricao, objetivos e social. O backend utiliza Spring Boot, Java, PostgreSQL, JPA, Flyway e JWT. Tambem foram implementadas migracoes do banco, validacoes e testes unitarios dos principais serviços.

#### Legenda sugerida

> Evidencia do desenvolvimento do backend do GymNotes, incluindo API REST, banco PostgreSQL, autenticacao e regras de treino e nutricao.

---

### 4.3 Desenvolvimento do frontend e interfaces

- Horas simuladas no sistema atual: 9h
- Evidencias: capturas das telas e fluxos

#### Descricao curta

Desenvolvimento das interfaces responsivas e integração com a API.

#### Conteudo detalhado

Foi implementada uma interface responsiva com Next.js e React, incluindo telas de login, perfil, treinos, nutricao, objetivos e feed. Foram utilizados React Query e Axios para cache, mutacoes e autenticacao das requisicoes.

#### Legenda sugerida

> Evidencias das telas responsivas do GymNotes, mostrando a interface de treino, nutricao, objetivo e feed social.

---

## 5. Encerramento com o publico-alvo

### Tipo sugerido no BenServer

Apresentacao da solucao desenvolvida

### Periodo sugerido

- Inicio: **[CONFIRMAR DATA DAS FOTOS]**
- Fim: **[CONFIRMAR MESMA DATA OU DIA FINAL]**
- Horas sugeridas: 2h

### Descricao curta sugerida

Apresentacao e validacao do GymNotes com usuarios de academia, incluindo demonstracao das funcionalidades, teste pratico da plataforma e coleta de feedback sobre a montagem de fichas e registros de treino.

### Conteudo detalhado sugerido

Foi realizada uma apresentacao do GymNotes em ambiente de academia para usuarios que praticam musculacao. Durante o encontro, o integrante do projeto demonstrou as funcionalidades de cadastro de exercicios, organizacao de fichas, configuracao de series, cargas e repeticoes, alem das areas relacionadas a nutricao e acompanhamento de progresso.

Os participantes puderam utilizar o aplicativo em situacao real e avaliar o fluxo de montagem de um treino. A experiencia permitiu identificar pontos positivos e oportunidades de melhoria. Em especial, o usuario observou dificuldade no entendimento da funcionalidade de bi-set, perguntando onde deveria ser incluido o segundo exercicio.

Tambem foi identificado que o exercicio pullover nao estava presente no catalogo e que seria importante apresentar campos claros entre as series para registrar carga e repeticoes de cada exercicio em uma combinacao de bi-set. Apesar das observacoes, o usuario afirmou que o aplicativo estava bom e considerou a solucao util.

O feedback obtido sera utilizado para melhorar a interface, ampliar o catalogo de exercicios e tornar o processo de configuracao de series mais intuitivo.

---

## 6. Evidencias visuais sugeridas

### Evidencia 1 - Apresentacao da solucao

**Arquivo sugerido:** `Apresentando ao publico Alvo.jpg`

**Legendas sugerida:**

> Integrante do projeto Lukas Rocha apresenta o aplicativo GymNotes ao publico-alvo em ambiente de academia. O momento demonstra a apresentacao das principais funcionalidades da plataforma.

### Evidencia 2 - Uso da interface pelo publico-alvo

**Arquivos sugeridos:**

- `Publico alvo usando o produto (1).jpeg`
- `Publico alvo usando o produto (2).jpeg`
- `Publico alvo usando o produto (3).jpeg`

**Legenda sugerida:**

> Usuario da academia interage com o GymNotes durante a fase de validacao pratica. Na demonstracao, sao explorados os fluxos de organizacao de exercicios, fichas, series, cargas e repeticoes.

### Evidencia 3 - Demonstracao da montagem de treino

**Arquivos sugeridos:**

- `Conversa com publico alvo (1).jpeg`
- `Conversa com publico alvo (2).jpeg`
- `Apresentação do produto ao publico alvo slides.jpeg`

**Legenda sugerida:**

> O publico-alvo acompanha a demonstracao das funcionalidades de montagem de treino e recebe explicacoes sobre a configuracao de series e a interface do GymNotes.

### Evidencia 4 - Feedback registrado

**Arquivos sugeridos:**

- `Relatos Usuario (1).jpeg`
- `Relatos Usuario (2).jpeg`

**Legendas sugeridas:**

> Registro do feedback recebido durante o teste do GymNotes. O usuario solicitou maior clareza ao configurar bi-set e informou que o exercicio pullover nao estava disponivel no catalogo.

> A conversa demonstra a sugestao de incluir campos para carga e repeticoes entre os exercicios do bi-set. O usuario reconheceu que o aplicativo estava bom e apontou melhorias para a interface.

---

## 7. Resultados da validacao

### Pontos positivos observados

- Publico-alvo conseguiu compreender o objetivo da plataforma.
- O aplicativo foi utilizado em ambiente real de academia.
- Foram testados fluxos de cadastro e montagem de fichas.
- O publico conseguiu identificar funcionalidades relacionadas a treino e nutricao.
- A interface e a proposta foram consideradas positivas pelo usuario.

### Pontos de melhoria identificados

- Melhorar a clareza da configuracao de bi-set.
- Inserir ou melhorar o posicionamento do segundo exercicio.
- Adicionar o exercicio pullover ao catalogo.
- Mostrar campos claros de carga e repeticao entre os exercicios de bi-set.
- Tornar a montagem da ficha mais intuitiva.

### Decisoes futuras sugeridas

- Atualizar a interface de selecao de tecnicas de serie.
- Ampliar o catalogo de exercicios.
- Realizar novo teste depois das melhorias.
- Registrar uma nova entrega ou validacao com o publico-alvo.

---

## 8. Checklist global simulado

| Item | Situação atual esperada | Providencia |
|---|---|---|
| Grupo vinculado | OK | Nenhuma |
| Resumo do projeto | OK | Conferir texto final |
| Endereco | OK | Nenhuma |
| Pelo menos um bloco concluido | Concluido | Verificar se o sistema mantem esta situacao |
| Atividades completas | OK | Conferir texto e horas da atividade final |
| Evidencias completas | OK, com uma evidência final | Conferir se a foto correta foi anexada |
| Legendas completas | OK | Ajustar para os arquivos finais |
| Cidade/UF | OK | Nenhuma |
| Assinaturas dos alunos | Pendente | Lukas deve assinar |
| Participantes externos cadastrados | Pendente | Cadastrar participante externo |
| Avaliacoes aplicaveis | Pendente | Copiar e enviar link |
| Assinaturas externas | Pendente | Solicitar assinatura |
| Avaliacao e assinatura ligadas | Pendente | Validar no sistema |
| Assinaturas de coautores | OK | Nenhum coautor |
| PDF disponivel | Pendente | Resolver pendencias |

---

## 9. Dados que ainda faltam confirmar

Os seguintes dados precisam ser completados antes do uso oficial no BenServer:

- Data exata da apresentacao e validacao.
- Nome completo do participante externo.
- Vinculo do participante externo com a academia.
- Contato ou e-mail do participante externo.
- Nome da academia ou endereco completo.
- Duracao real da atividade final.
- Confirmacao de que a foto selecionada mostra integrante, publico-alvo e momento da apresentacao.
- Confirmacao das legendas de cada evidencia.
- Definicao do participante externo que fara avaliacao e assinatura.
- Confirmacao da assinatura do aluno.

---

## 10. Texto pronto para avaliacao do participante

### Perguntas sugeridas

1. O GymNotes atende a necessidade de organizacao dos treinos?
2. A interface foi clara e facil de utilizar?
3. Os exercicios, series e cargas foram apresentados de forma compreensivel?
4. As funcionalidades de nutrição foram faceis de entender?
5. Quais melhorias poderiam ser realizadas?
6. O aplicativo foi considerado util para a rotina de musculação?

### Comentario sugerido pelo participante

O GymNotes apresenta uma proposta util para organizar treinos e acompanhar cargas, repeticoes e informacoes relacionadas ao acompanhamento fisico. Durante o teste, a plataforma foi considerada positiva. Foram sugeridas melhorias relacionadas a configuracao da tecnica bi-set, inclusao do exercicio pullover e maior clareza no registro de carga e repeticoes.

---

## 11. Ordem final recomendada

1. Confirmar a data real da apresentacao.
2. Selecionar as fotos mais claras.
3. Anexar pelo menos uma foto presencial com integrante e publico-alvo.
4. Completar as legendas.
5. Conferir o texto da atividade final.
6. Cadastrar o participante externo.
7. Enviar o link da avaliacao.
8. Solicitar a assinatura.
9. Assinar como integrante.
10. Revisar o checklist.
11. Gerar e baixar o PDF.
12. Enviar o PDF no AVA.
