# GymNotes — estado e planejamento dos blocos

**Atualizado em:** 20/11/2026  
**Fonte do estado do Bloco 1:** página do relatório no BenServer, consultada e atualizada em 20/11/2026.  
**Objetivo:** preservar o que já está registrado e orientar o planejamento das três fases dos quatro blocos sem inventar atividades, datas ou horas.

> Este documento é uma referência de planejamento; não altera o conteúdo do BenServer. O arquivo `documento-simulado-relatorio-extensao.md` contém informações de uma etapa anterior e não deve prevalecer sobre o estado atual do sistema descrito aqui.

## 1. Regras para continuar o relatório

- Registrar somente atividades que realmente aconteceram e descrever o que foi feito.
- Confirmar datas e horas reais antes de criar ou editar atividades.
- Respeitar o limite indicado pelo BenServer: até 8h por dia e 15h por semana, de segunda a domingo.
- Não distribuir horas ficticiamente entre semanas nem contar a mesma atividade em mais de um bloco.
- Usar evidências correspondentes ao trabalho registrado, com legendas objetivas.
- Planejar cada bloco como um ciclo: **Conhecer** uma necessidade real, **Construir** uma resposta e **Entregar** ou demonstrar o resultado ao público-alvo.
- O limite de 60h por bloco não deve ser tratado como meta a preencher se o trabalho real não exigir essa carga.
- Antes de editar uma atividade concluída no BenServer, considerar que ela pode voltar para rascunho.

## 2. Bloco 1 — estado confirmado

O BenServer mostra **60 de 60 horas**, com as três fases concluídas e o bloco marcado como concluído. Os registros abaixo refletem o que aparece atualmente na página. O usuário confirmou o período e as horas das atividades de diagrama/fluxograma e modelo relacional; os demais períodos e cargas não foram revalidados com comprovantes nesta revisão.

### Fase 1 — Conhecer

- **Atividade:** Primeiro contato com o público-alvo
- **Tipo:** Contato e aproximação
- **Período registrado:** 07/08/2026 a 11/08/2026
- **Horas:** 8
- **Descrição:** Conversa com praticante de musculação para compreender como organiza os treinos e as dificuldades de registrar exercícios, séries e cargas.
- **Relato:** Durante conversa presencial, o praticante apresentou no celular suas anotações de treino mantidas no aplicativo de notas. O registro reunia a divisão semanal e os exercícios planejados, evidenciando a necessidade de consultar e organizar informações manualmente durante a rotina de treino. A conversa tratou da dificuldade de manter fichas e exercícios organizados e da oportunidade de centralizar no GymNotes os treinos, exercícios, séries, cargas e repetições. As observações foram consideradas no levantamento de necessidades e na definição dos requisitos do produto.
- **Evidência:** `Conversa com publico alvo (1).jpeg`
- **Legenda:** Durante conversa com integrante do grupo, o praticante mostrou no celular suas anotações pessoais de treino no aplicativo Notas. A imagem registra a dificuldade de depender de anotações manuais para organizar a rotina de exercícios e contribuiu para identificar a necessidade de centralizar as fichas no GymNotes.

### Fase 2 — Construir

#### Levantamento e documentação de requisitos

- **Tipo:** Planejamento e modelagem
- **Período registrado:** 13/08/2026 a 23/08/2026
- **Horas:** 9
- **Descrição:** Levantamento e documentação dos requisitos funcionais e não funcionais do GymNotes, definindo personas, escopo do MVP e principais fluxos de uso.
- **Relato:** O levantamento foi consolidado no Documento de Produto (MRP/PRD), incluindo visão e proposta de valor, problemas que motivaram a solução, personas, requisitos de treinos, nutrição, metas e recursos sociais, requisitos não funcionais, limites do MVP e jornada principal do usuário.
- **Evidências:**
  - `Levantamento Requisitos PRD e MRP (2).png` — páginas 1 e 2: visão, proposta de valor, problemas, personas e requisitos.
  - `Levantamento Requisitos PRD e MRP (1).png` — páginas 3 e 4: requisitos sociais e não funcionais, limites do MVP, jornada e próximos passos.

#### Criação de diagramas e fluxogramas

- **Tipo:** Planejamento e modelagem
- **Período registrado:** 30/08/2026 a 14/09/2026
- **Horas:** 23
- **Descrição:** Criação do diagrama de arquitetura e fluxo do GymNotes, representando a comunicação entre o frontend, o backend, os domínios do produto e a persistência de dados.
- **Relato:** Foi elaborado um diagrama para documentar a arquitetura do GymNotes e tornar visível o percurso das requisições. O diagrama representa o acesso do usuário às páginas e componentes do frontend em Next.js; a comunicação com a API REST em `/api/v1` por Axios e React Query, usando HTTPS, JSON e Bearer JWT; a organização do backend Spring Boot com segurança, controllers REST, serviços de domínio e repositórios JPA; os domínios de treinos e exercícios, nutrição e refeições, objetivos e progresso, amizades e feed, perfil e usuários; e a persistência em PostgreSQL, as migrações Flyway e o armazenamento de mídia no Vercel Blob. O material apoia a compreensão da arquitetura e o planejamento das etapas seguintes, incluindo a criação do modelo relacional.
- **Evidência:** `gymnotes-fluxograma.png`
- **Legenda:** Diagrama de arquitetura do GymNotes, mostrando o fluxo entre o usuário, o frontend Next.js, a API REST e o backend Spring Boot, além dos domínios do produto e da persistência em PostgreSQL e Vercel Blob.
- **Status:** Concluída no BenServer após a substituição e o envio da evidência.

**Histórico da substituição:** em 20/11/2026, a atividade anteriormente registrada como “Desenvolvimento do backend e APIs” foi substituída, a pedido do usuário, por “Criação de diagramas e fluxogramas”. A evidência `Backend.png` foi removida desse registro e trocada por `gymnotes-fluxograma.png`. O trabalho de backend continua fazendo parte do projeto, mas não está mais descrito nessa atividade do Bloco 1; seu eventual registro em outro bloco deve usar dados e evidências corretos e não duplicar horas.

#### Criação do modelo relacional do banco de dados

- **Tipo:** Planejamento e modelagem
- **Período registrado:** 20/09/2026 a 30/09/2026
- **Horas:** 18
- **Descrição:** Criação do modelo relacional do banco de dados do GymNotes, representando tabelas, atributos, chaves e relacionamentos entre os dados principais.
- **Relato:** Foi elaborado um recorte do modelo relacional para documentar as principais entidades do banco de dados e seus relacionamentos. O diagrama apresenta as tabelas `users`, `workout_sessions`, `workout_sets`, `meal_logs` e `exercises`, seus principais atributos e tipos de dados, chaves primárias e estrangeiras, quatro relações físicas entre as tabelas e as regras de exclusão em cascata assinaladas na imagem. O material serve de referência para a criação e manutenção do banco relacional do GymNotes.
- **Evidência:** `gymnotes-modelo-relacional.png`
- **Legenda:** Modelo relacional do GymNotes com cinco tabelas (`users`, `workout_sessions`, `workout_sets`, `meal_logs` e `exercises`), destacando chaves primárias, chaves estrangeiras e quatro relações físicas.
- **Status:** Concluída no BenServer após a substituição e o envio da evidência.

**Histórico da substituição:** em 20/11/2026, a atividade anteriormente registrada como “Integração entre frontend, backend e banco de dados” foi substituída, a pedido do usuário, por “Criação do modelo relacional do banco de dados”. A evidência `Integração entre frontend, backend e banco de dados.png` foi removida desse registro e trocada por `gymnotes-modelo-relacional.png`. A integração continua fazendo parte do projeto e está prevista na distribuição do Bloco 4; se vier a ser registrada ali, confirmar datas e horas reais e evitar contabilizar o mesmo trabalho duas vezes.

#### Total da Fase 2

**50h** — 9h de requisitos, 23h de diagramas/fluxogramas e 18h de modelo relacional.

### Fase 3 — Entregar

- **Atividade:** Demonstração prática da solução
- **Tipo:** Apresentação e demonstração
- **Data registrada:** 01/10/2026
- **Horas:** 2
- **Descrição:** Demonstração presencial das principais funcionalidades do GymNotes ao público-alvo em ambiente de academia.
- **Relato:** Em encontro presencial na academia, o integrante do projeto apresentou o GymNotes e sua proposta de centralizar informações da rotina de musculação. Durante a demonstração, percorreu as principais telas de organização de fichas, seleção de exercícios e registro de séries, cargas e repetições. Também apresentou as áreas de nutrição e acompanhamento do aplicativo. A atividade teve como objetivo mostrar ao público-alvo as funcionalidades da solução.
- **Evidência:** `Apresentando ao publico Alvo.jpg`
- **Legenda:** Integrante do projeto apresenta o GymNotes ao público-alvo em ambiente de academia durante a demonstração prática da solução. A imagem registra o encontro presencial e a interação dos participantes.
- **Observação de escopo:** O relato descreve somente a demonstração. Não acrescentar teste ou coleta de feedback a este registro, conforme orientação do usuário.

### Total do Bloco 1

| Fase | Horas |
|---|---:|
| Fase 1 — Conhecer | 8 |
| Fase 2 — Construir | 50 |
| Fase 3 — Entregar | 2 |
| **Total** | **60** |

## 3. Estado conhecido do Bloco 2

Na última conferência da página do Bloco 2:

- **Fase 1:** “Diagnóstico da situação ou problema”, concluída, com 8h e duas evidências (`Relatos Usuario (1).jpeg` e `Relatos Usuario (2).jpeg`). O período informado pelo usuário foi 03/10/2026 a 05/10/2026.
- **Fase 2:** atividade “Correções, ajustes e melhorias”, com 30h no período informado de 06/10/2026 a 16/10/2026. O usuário confirmou que as melhorias foram implementadas. A atividade tem uma evidência anexada e permanece como rascunho.
- **Evidência anexada à Fase 2:** `novas implementacoes.jpeg`, com legenda sobre a tela de técnicas de execução e a opção Bi-set. A captura mostra a opção Bi-set no seletor, mas não demonstra, por si só, a inclusão de dois exercícios nem a identificação do pullover no catálogo.
- **Fase 3:** pendente na última conferência.

**Atenção à carga horária:** o BenServer indicava limite de 15h por semana. A atividade de 30h da Fase 2 ocupa o máximo de duas semanas; conferir também a distribuição semanal da atividade de 8h da Fase 1 e de qualquer outra atividade, especialmente na semana de 05/10 a 11/10. Não concluir o registro sem confirmar que os totais reais por semana respeitam o limite.

O Bloco 2, portanto, **não está vazio** no estado conhecido. Não apagar nem alterar as atividades existentes durante o replanejamento sem decisão expressa.

## 4. Plano dos quatro blocos

As Fases 1 e 3 abaixo continuam como propostas de organização. A distribuição da Fase 2 foi definida pelo usuário nesta revisão. O plano não altera automaticamente registros existentes no BenServer. Datas, horas, participantes, resultados e evidências futuras devem ser confirmados antes de criar ou editar atividades.

### Distribuição definida para a Fase 2

| Bloco | Etapas planejadas | Tipos de atividade no BenServer |
|---|---|---|
| 1 | Levantamento e documentação de requisitos, criação do diagrama/fluxograma e criação do modelo relacional (**já registrados**). | `Planejamento e modelagem · Levantamento e documentação de requisitos`; `Planejamento e modelagem · Criação de diagramas e fluxogramas`; `Planejamento e modelagem · Criação do modelo relacional do banco de dados`. |
| 2 | Criação/configuração do banco de dados e codificação das funcionalidades. | `Desenvolvimento e implementação · Criação e configuração do banco de dados`; `Desenvolvimento e implementação · Codificação e desenvolvimento de funcionalidades`. |
| 3 | Desenvolvimento do backend e do frontend. | `Desenvolvimento e implementação · Desenvolvimento do backend e APIs`; `Desenvolvimento e implementação · Desenvolvimento do frontend e interfaces`. |
| 4 | Integração entre as partes e correções/melhorias. | `Desenvolvimento e implementação · Integração entre frontend, backend e banco de dados`; `Testes e melhorias · Correções, ajustes e melhorias`. |

**Compatibilidade com o estado atual:** a Fase 2 do Bloco 1 agora contém requisitos, diagrama/fluxograma e modelo relacional, alinhados à distribuição planejada. Os registros anteriores de backend e integração foram substituídos; seus detalhes e evidências removidas estão preservados apenas como histórico neste documento. O Bloco 2 tem uma atividade de correções e melhorias em rascunho, embora a nova distribuição reserve correções para o Bloco 4. Não duplicar trabalho nem horas ao continuar o replanejamento.

### Bloco 1 — Organização inicial de treinos e apresentação do GymNotes

**Situação:** concluído no BenServer; preservar o registro atual.

| Fase | Trabalho |
|---|---|
| Conhecer | Primeiro contato e levantamento da dificuldade de organizar treinos em anotações manuais. **Já registrado.** |
| Construir | Levantamento/documentação de requisitos, diagrama/fluxograma de arquitetura e modelo relacional estão registrados. A integração foi retirada desta Fase 2 e está planejada para o Bloco 4; qualquer novo registro precisa representar trabalho real ainda não contabilizado. |
| Entregar | Demonstração presencial das funcionalidades ao público-alvo, sem relatar feedback que não pertence a essa atividade. **Já registrado.** |

### Bloco 2 — Usabilidade da montagem de treino

**Situação atual:** diagnóstico concluído; há uma atividade de correções e melhorias em rascunho; encerramento pendente. **Distribuição planejada para a Fase 2:** banco de dados e codificação.

| Fase | Trabalho |
|---|---|
| Conhecer | Documentar a dúvida sobre bi-set, a localização do pullover e a clareza dos campos por exercício. **Diagnóstico já registrado.** |
| Construir | Planejar a criação/configuração do banco de dados e a codificação de funcionalidades, com as categorias exatas indicadas na tabela. A atividade de correções já existente no rascunho precisa de uma decisão: mantê-la no Bloco 2 ou reorganizá-la no Bloco 4, sem duplicar o trabalho nem perder seu histórico. |
| Entregar | Fazer uma demonstração da solução implementada ao público-alvo. Definir o foco e as evidências quando a atividade acontecer, sem presumir que será a mesma demonstração do Bloco 1. |

### Bloco 3 — Registro de nutrição e acompanhamento de metas

**Situação:** proposta; verificar o estado do bloco no BenServer antes de criar qualquer atividade.

| Fase | Trabalho proposto |
|---|---|
| Conhecer | Conversar com público-alvo sobre como registra refeições, porções e metas e quais informações são difíceis de acompanhar. Usar necessidades reais e evitar coletar dados de saúde desnecessários. |
| Construir | Planejar o desenvolvimento do backend e do frontend, conforme os tipos exatos definidos para a Fase 2. Delimitar funcionalidades com base no que já existe no produto e no que realmente foi desenvolvido neste ciclo, evitando registrar novamente trabalho de outro bloco. |
| Entregar | Demonstrar o fluxo atualizado de registro de refeição e acompanhamento de meta a um participante. Registrar a interação e, se houver, os resultados ou sugestões em atividade/evidência correspondente. |

### Bloco 4 — Experiência integrada, privacidade e entrega final

**Situação:** proposta; verificar o estado do bloco no BenServer antes de criar qualquer atividade.

| Fase | Trabalho proposto |
|---|---|
| Conhecer | Investigar com o público-alvo como deseja consultar e compartilhar o progresso e que controles de privacidade espera. Não presumir que todos querem publicar informações pessoais. |
| Construir | Planejar a integração entre frontend, backend e banco de dados e, em seguida, as correções e melhorias realmente identificadas. O registro de integração antes mantido no Bloco 1 foi substituído pelo modelo relacional; decidir se o trabalho de integração será registrado no Bloco 4, sem duplicar atividades ou horas. A atividade de correções do Bloco 2 continua em rascunho e também exige decisão antes de ser reorganizada. |
| Entregar | Apresentar a versão integrada em um cenário real de uso e encerrar o ciclo com o público-alvo. Obter avaliação/assinatura externa somente conforme o processo e os consentimentos exigidos pelo BenServer e pelo curso. |

## 5. Evidências a preparar por fase

- **Conhecer:** registro de entrevista, observação ou conversa; foto presencial quando aplicável; legenda com atividade, data e papéis dos participantes; autorização para uso de imagem quando necessária.
- **Construir:** tela funcional que demonstre o resultado, documento de requisitos/modelagem ou saída de teste. Evitar capturas de código quando uma tela de produto comprovar melhor o comportamento.
- **Entregar:** demonstração ou uso da solução pelo público-alvo; evidência do momento e do resultado observado. Não descrever como teste, avaliação ou feedback se foi apenas apresentação.
- Em todas as fases, evitar expor tokens, dados pessoais, informações de saúde ou contas reais nas capturas.

## 6. Próximas decisões e ordem de trabalho

1. Manter o Bloco 1 como referência concluída: requisitos, diagrama/fluxograma e modelo relacional estão registrados na Fase 2. Os registros de backend e integração foram substituídos; usar o histórico deste documento para não duplicar conteúdos ou horas ao preencher os blocos seguintes.
2. No Bloco 2, decidir o destino da atividade de correções em rascunho, planejar banco de dados/codificação e confirmar a distribuição semanal das 8h + 30h antes de concluir ou criar registros.
3. Conferir o estado dos Blocos 3 e 4 no BenServer e evitar repetir backend, frontend, integração ou correções que já estejam registrados em outro bloco.
4. Confirmar com o usuário a necessidade observada, o trabalho efetivamente realizado, o público envolvido, o período e as horas reais antes de preencher novas fases.
5. Ao final de cada bloco, revisar descrição, conteúdo, horas, evidências e legendas antes de concluir.



bloco 1 fase 2, 
as etapas serão levantamento e documentaçao de requisitos que ja esta ok
criaçao de diagramas e do modelo relacional, vamos fazer isso depois
bloco 2, fase 2
criação de banco de dados e codificação
bloco 3 fase 2
desenvolvimento backend e frontend
bloco 4 fase 2
integração e correções e melhorias


fase 1 ´bloco 3 e 4
tirar foto com timaia
bloco 3

