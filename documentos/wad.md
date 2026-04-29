<img src="../assets/logointeli.png">


# WAD - Web Application Document - Módulo 2 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo

#### Nomes dos integrantes do grupo



## Sumário

[1. Introdução](#c1)

[2. Visão Geral da Aplicação Web](#c2)

[3. Projeto Técnico da Aplicação Web](#c3)

[4. Desenvolvimento da Aplicação Web](#c4)

[5. Testes da Aplicação Web](#c5)

[6. Estudo de Mercado e Plano de Marketing](#c6)

[7. Conclusões e trabalhos futuros](#c7)

[8. Referências](c#8)

[Anexos](#c9)

<br>


# <a name="c1"></a>1. Introdução (sprints 1 a 5)

*Preencha com até 300 palavras – sem necessidade de fonte*

*Contextualize aqui a problemática trazida pelo parceiro de projeto.*

*Descreva brevemente a solução desenvolvida para o parceiro de negócios. Descreva os aspectos essenciais para a criação de valor do produto, com o objetivo de ajudar a entender melhor a realidade do cliente e entregar uma solução que está alinhado com o que ele espera.*

*Observe a seção 2 e verifique que ali é possível trazer mais detalhes, portanto seja objetivo aqui. Atualize esta descrição até a entrega final, conforme desenvolvimento.*

# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter (sprint 1)

As Cinco Forças de Porter são utilizadas para analisar a competitividade de um mercado através de cinco dimensões estratégicas. Nesta seção, essa metodologia foi aplicada para compreender o contexto da Pulse Mais e alinhar o desenvolvimento da solução ao seu ambiente competitivo. 

<div align="center">
  <sub>Imagem 1 - Template 5 Forças de Porter </sub><br>
  <img src="../assets/CincoForcas.png" width="100%" alt="Sitetização das 5 forças de Porter em template"><br>
  <sup>Fonte: Autores</sup>
</div>

1.Análise da rivalidade entre concorrentes existentes
A Pulse Mais concorre com instituições como Instituto PROA, Reprograma e Escola da Nuvem na capacitação tecnológica de jovens em vulnerabilidade. Seu diferencial está em oferecer uma jornada completa de formação técnica, mentoria com profissionais do mercado, apoio psicológico e doação de equipamentos(Material Pulse Mais). Segundo a Endeavor (2025) [[1]](#ref1), 80% das 154 iniciativas sociais de formação tecnológica no Brasil focam em cursos de curta duração, sem acompanhamento integral, resultando em uma concorrência moderada.

2.Poder de barganha dos fornecedores
Em organizações do terceiro setor, fornecedores são compreendidos como financiadores, pois viabilizam a operação. A Pulse Mais depende de parceiros como FIAP, Alura e CLM [[2]](#ref2). Segundo o Relatório BISC 2024 [[3]](#ref3), 62% dos investidores sociais preveem reduzir seus aportes  evidenciando um cenário desafiador que, aliado à dificuldade de conquistar novos parceiros, resulta em um poder de negociação dos fornecedores alto.

3.Poder de barganha dos clientes
Os clientes são jovens entre 17 e 26 anos, de baixa renda, residentes em regiões periféricas de São Paulo. Pesquisa da Fundação Roberto Marinho e do Itaú Educação e Trabalho (2024) [[4]](#ref4) aponta que 9,8 milhões de jovens estão fora da escola, sendo 78% de famílias com renda de até um salário mínimo evidenciando a fragilidade desse público e sua dependência de iniciativas gratuitas, resultando em um baixo poder de negociação.

4.Ameaça de novos entrantes
A ameaça é baixa. Atuar nesse nicho exige captação de parceiros, metodologia própria e rede de voluntários  barreiras que demandam tempo e investimento. O governo brasileiro exige no mínimo dois anos de existência para que uma ONG solicite recursos públicos [[5]](#ref5), e vínculos territoriais com jovens periféricos não se replicam rapidamente.

5.Ameaça de produtos substitutos
A ameaça é baixa a moderada. IBM e Google expandiram formações gratuitas em tecnologia  o IBM SkillsBuild oferece mais de 1.000 cursos [[6]](#ref6) e o Google firmou parceria com o CIEE para capacitar jovens de baixa renda [[7]](#ref7). No entanto, nenhuma dessas plataformas oferece apoio psicológico, mentoria e planejamento de carreira, limitando sua capacidade de substituir completamente a Pulse Mais.

### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

*Preencha com até 100 palavras – sem necessidade de fonte*

*Apresente uma visão geral da situação do parceiro com base na matriz SWOT (forças, fraquezas, oportunidades e ameaças). Foque na relação com os concorrentes e o posicionamento da instituição.*

### 2.1.3. Solução (sprints 1 a 5)

1 - Problema a ser resolvido:
Com o crescimento dos programas e a alta rotatividade de participantes da Pulse Mais, a instituição enfrenta fragmentação de dados acadêmicos, de jornada e empregabilidade dos alunos em múltiplas planilhas isoladas. Isso dificulta a análise estratégica e o planejamento futuro, gera dependência da memória individual da equipe e aumenta o risco de registros desatualizados ou perda de informações críticas.

2 - Dados disponíveis (mencionar fonte e conteúdo; se não houver, indicar “não se aplica”):
Os dados foram fornecidos pela Pulse Mais e incluem: relatório de atividades  oficial da instituição, com informações sobre desempenho, doadores e participantes dos programas; apresentações institucionais, com detalhes sobre missão, serviços e público atendido; e o Planilhão de jovens do Framework, planilha atual que demonstra como os dados dos alunos são estruturados e servirá de referência para o desenvolvimento.

3 - Solução proposta:
A solução consiste no desenvolvimento de uma aplicação web integrada a um banco de dados, que substitui as planilhas atuais e centraliza os dados da instituição. A plataforma contará com dashboard de métricas de impacto, módulo de registro de jornada pela equipe, portal do aluno com histórico e evolução na instituição, prontuário digital exclusivo para o psicólogo e filtros avançados de segmentação.

4 - Forma de utilização da solução:
A plataforma será alimentada pela migração das planilhas atuais da instituição, popularizando o banco de dados centralizado. O acesso ocorre por perfis: gestores visualizam métricas de impacto; coordenadores registram desempenho, frequência e empregabilidade; psicólogos inserem registros exclusivos de saúde mental. Os alunos também acessam a plataforma para atualizar seus dados cadastrais e de perfil.

5 - Benefícios esperados:
 Com o desenvolvimento dessa solução, a equipe pretende facilitar a análise de métricas institucionais, permitindo planejar ações futuras de forma mais eficiente. Espera-se reduzir a evasão, aumentar a empregabilidade dos alunos e eliminar a perda de informações, possibilitando maior acompanhamento tanto dos alunos ativos quanto dos ex-alunos, fortalecendo a transparência institucional junto aos parceiros.

6- Critério de sucesso e como será avaliado: O sucesso será medido pela entrega de uma plataforma centralizada que execute todas as funcionalidades do MVP sem erros ou perda de informações, otimizando o serviço da instituição. Os critérios incluem eficiência operacional, redução da jornada de trabalho e melhoria na análise de métricas. A avaliação ocorrerá ao longo do desenvolvimento, por meio de testes e feedbacks com os pontos focais da Pulse Mais a cada sprint.

### 2.1.4. Value Proposition Canvas (sprint 1): 
*Sem limite de palavras – usar template do curso*

*Elaborar o Value Proposition Canvas com base na proposta de solução definida.*

### 2.1.5. Matriz de Riscos do Projeto (sprint 1)

*Sem limite de palavras – usar template do curso*

*Registre na matriz os riscos identificados no projeto.*

## 2.2. Personas (sprint 1)

*Posicione aqui suas Personas em forma de texto markdown com imagens, ou como imagem de template preenchido. Atualize esta seção ao longo do módulo se necessário.*

## 2.3. User Stories (sprints 1 a 5)

*Posicione aqui a lista de User Stories levantadas para o projeto. Siga o template de User Stories e utilize a mesma referência USXX no roadmap de seu quadro Kanban. Indique todas as User Stories mapeadas, mesmo aquelas que não forem implementadas ao longo do projeto. Não se esqueça de explicar o INVEST das 5 User Stories prioritárias*

*ATUALIZE ESTA SEÇÃO SEMPRE QUE ALGUMA DEMANDA MUDAR EM SEU PROJETO*

*Template de User Story*
Identificação | USXX (troque XX por numeração ordenada das User Stories)
--- | ---
Persona | nome da Persona
User Story | "como (papel/perfil), posso (ação/meta), para (benefício/razão)"
Critério de aceite 1 | CR1: descrever cenário + testes de aceite
Critério de aceite 2 | CR2: descrever cenário + testes de aceite
Critério de aceite ... | CR...
Critérios INVEST | *(Por que é Independente? Por que é Negociável? Por que é Valorosa? Por que é Estimável? Por que é Pequena? Por que é Testável?)*

# <a name="c3"></a>3. Projeto da Aplicação Web (sprints 1 a 5)

## 3.1. Requisitos do Sistema (sprints 1 a 5)

*Esta seção formaliza o que o sistema deve fazer, sob quais regras e com quais qualidades. Atualize a cada sprint conforme os requisitos evoluem.*

### 3.1.1. Requisitos Funcionais (sprint 1, refinar até sprint 5)

*Liste os RF numerados de forma objetiva e verificável. Cada RF deve poder ser convertido em caso de teste.*

| ID    | Descrição | Prioridade | Status |
|-------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|--------------|
| RF001 | O sistema deve identificar o perfil de estudante com base na rota de acesso definida previamente pelo gestor, permitindo que o aluno visualize e edite apenas seus próprios dados cadastrais básicos | alto | planejado |
| RF002 | O sistema deve identificar o perfil de professor ou gestor com base na rota de acesso, concedendo permissão para registrar frequências, anotações qualitativas e dados de jornada dos alunos | alto | planejado |
| RF003 | O sistema deve identificar o perfil de psicólogo com base na rota de acesso, concedendo permissão para registro de prontuários de saúde mental dos alunos | alto  | planejado |
| RF004 | O sistema deve permitir que o aluno registre um e-mail primário, um e-mail secundário, um telefone primário e um telefone secundário em seu perfil | alto | planejado |
| RF005 | O sistema deve permitir que gestores criem novos campos de dados nos perfis dos alunos, escolhendo o tipo do campo entre texto, número, data e lista de opções, sem necessidade de intervenção de um desenvolvedor | alto | planejado |
| RF006 | O sistema deve exibir ao aluno, em seu portal, o histórico completo de sua jornada na Pulse Mais, incluindo programas cursados, eventos participados, certificados conquistados e situação de empregabilidade registrada pela equipe | alto | planejado |
| RF007 | O sistema deve exibir ao aluno seus alertas de frequência de forma visível em seu portal | média | planejado |
| RF008 | O sistema deve permitir que professores e gestores registrem a frequência e a participação dos alunos em aulas e eventos, com obrigatoriedade de informar a data do registro, o responsável e o tipo de atividade | alto | planejado |
| RF009 | O sistema deve permitir que o psicólogo registre observações individuais sobre o aluno no prontuário de saúde mental, com data e identificação do profissional. | média | planejado |
| RF010 | O sistema deve tornar o prontuário de saúde mental acessível apenas ao psicólogo, exibindo para os gestores somente a informação de dados gerais de condição de estabilidade emocional, sem acesso ao conteúdo das observações | média | planejado |
| RF011 | O sistema deve permitir que gestores registrem a conquista de emprego de um aluno, informando empresa, cargo, data de início e faixa salarial, sendo permitido apenas um emprego ativo registrado por vez | alto | planejado |
| RF012 | O sistema deve atualizar automaticamente o dashboard da equipe gestora com indicadores de frequência por aluno e por turma, total de jovens empregados, taxa de retenção no emprego e total de alunos concluintes por período | alto | planejado |
| RF013 | O sistema deve gerar um alerta para a equipe gestora quando um aluno atingir mais de 5% de faltas em uma turma ou deixar de entregar duas ou mais atividades consecutivas, sinalizando risco de evasão | alto | planejado |
| RF014 | O sistema deve permitir filtrar alunos por idade, situação de empregabilidade, turma, localização residencial, quantidade de eventos participados ou gênero | média | planejado |
| RF015 | O sistema pode oferecer um canal para que professores e gestores enviem e-mails informativos e convites de eventos para alunos com e-mail cadastrado e status ativo ou ex-aluno | baixo | planejado |
| RF016 | O sistema pode permitir a importação de arquivos CSV seguindo um modelo de colunas definido pela plataforma, marcando os registros importados como migrados e alertando o gestor em caso de conflito com dados já existentes, sem sobrescrever automaticamente | baixo | planejado |                                          | Alta       | Planejado    |

### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

*Numere e redija as RN de forma implementável e testável. Toda RN deve ter pelo menos um teste automatizado associado a partir da sprint 3.*

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN001 | O sistema identifica o perfil do usuário e suas permissões com base na rota de acesso utilizada, e não por escolha de cargo. Caso o usuário tente acessar uma rota sem a permissão correspondente, o sistema deve bloquear a ação e exibir uma mensagem de "Acesso Negado".  | RF001, RF002, RF003 |
| RN002  | O usuário com perfil de aluno não tem permissão para visualizar o dashboard de indicadores gerais da equipe gestora, embora possa visualizar a progressão de sua própria jornada em seu portal.  | RF006 |
| RN003 | Apenas o usuário com perfil de psicólogo pode ter acesso para visualizar, inserir ou editar os dados de saúde mental dos alunos.  | RF009, RF010  |
| RN004 | Não é possível registrar uma presença em data futura.  | RF008 |
| RN005 | Um aluno só pode ter um emprego registrado com status ativo por vez no sistema.  | RF011 |
| RN006 | O indicador de total de jovens empregados contabiliza apenas os vínculos com status ativo e que possuam data de início registrada, excluindo o histórico de empregos anteriores (inativos).  | RF012 |
| RN007 | O aluno só pode atualizar seus dados cadastrais básicos (endereço, telefone e e-mail). Dados de jornada, frequência ou empregabilidade são bloqueados para edição pelo aluno, sendo geridos exclusivamente pela equipe.  | RF001  |
| RN008 | O aluno deve manter a frequência igual ou superior ao limite de 90% das aulas e entregar as atividades propostas.  | RF013  |
| RN009 | O prontuário de evolução do aluno é imutável após o registro. Novas informações ou atualizações clínicas devem ser feitas por meio de novas entradas, nunca editando ou apagando registros anteriores.  | RF009 |
| RN010 | Quando o aluno atingir o critério de alerta de evasão, o sistema enviará uma notificação à equipe gestora para que ela entre em contato. | RF013 |
| RN011 | Alunos que receberem o status definitivo de "evadido" são mantidos no banco de dados para composição de histórico, mas deixam de contabilizar nos indicadores e gráficos de conclusão do dashboard de gestão.  | RF012 |
| RN012 | O cálculo e acompanhamento dos marcos de retenção no emprego (3, 6 e 12 meses) só são ativados e computados pelo sistema se o registro do emprego possuir uma data de início formalmente preenchida.  | RF011 |

### 3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 1 a 5)

*Preencha os 8 eixos. Cada eixo deve ter ao menos um RNF verificável (com métrica, limite ou critério concreto) ou justificativa explícita de ausência. Evolua do conceitual (sprint 1) ao técnico mensurável (sprint 5).*

| Eixo                     | Requisito | Métrica / Critério | Como atendido |
|--------------------------|-----------|--------------------|---------------|
| USAB — Usabilidade       | Palheta de cores       | Contraste entre o primeiro plano e o fundo tem que estar ≥ 5:1         | Baseado no padrão de contraste do W3C os elementos e o fundo tem que seguir esse padrão para maior legibilidade           |
| CONF — Confiabilidade    | Integridade dos dados       |   0 perda de dados em operações críticas              |   Uso de banco SQLite com validações e controle de escrita com base no padrão do método ACID define quatro propriedades essenciais (Atomicidade, Consistência, Isolamento, Durabilidade)         |
| DES — Desempenho         | Tempo de carregamento da página       | p95 < X ms         | ...           |
| SUP — Suportabilidade    | Suporte a Resolução de Tela       | A interface deve renderizar corretamente em resoluções ≥ 360px de largura                | Consultando o DevTools existe um valor mínimo em pixels de largura para o funcionamento da página          |
| SEG — Segurança          | Proteção contra entrada inválida       | ...                | ...           |
| CAP — Capacidade         | Volume de usuários       | ...                | ...           |
| REST — Restrições Design | ...       | ...                | ...           |
| ORG — Organizacionais    | Metodologia de desenvolvimento       | Uso de sprints semanais                | Organização do desenvolvimento conforme a metodologia sprint.           |

### 3.1.4. Matriz RF → RN → Endpoint (sprints 3 a 5)

*Matriz de cobertura mostrando quais RN e endpoints implementam cada RF.*

| RF    | RN associadas | Endpoint    | Método |
|-------|---------------|-------------|--------|
| RF001 | RN01, RN02    | `/usuarios` | POST   |

## 3.2. Arquitetura (sprints 1 a 5)

### 3.2.1. Diagrama de Arquitetura (sprints 3 e 4)

*Posicione aqui o diagrama de arquitetura da solução, indicando as camadas principais (Controller, Service, Repository, Model) e suas responsabilidades. Atualize sempre que necessário.*

### 3.2.2. Diagrama de Casos de Uso (sprint 1)

*Apresente o diagrama de casos de uso com atores (boneco), casos (elipse) e as relações `<<include>>` / `<<extend>>` com semântica correta. Consulte a notação de referência em `in02/suporte/use-case_3.0_v1.0.pdf`.*

### 3.2.3. Diagrama de Classes do Domínio (sprint 2)

*Diagrama UML de classes com entidades, atributos, relacionamentos e responsabilidades. Diferencie **associação**, **agregação** (losango vazio), **composição** (losango cheio) e **herança** (triângulo vazio). Multiplicidade explícita em toda associação.*

### 3.2.4. Diagrama de Sequência UML (sprint 3)

*Ao menos um fluxo prioritário, mostrando a interação entre as camadas Controller → Service → Repository → Banco. Linhas de vida verticais, ativação correta, mensagens síncronas e assíncronas diferenciadas, retornos tracejados.*

### 3.2.5. Diagrama de Atividades ou Estados (sprint 3)

*Ao menos um fluxo relevante em UML ou BPMN. Use a notação da ferramenta escolhida de forma consistente (sem misturar convenções).*

### 3.2.6. Diagrama de Implantação (sprints 4 e 5)

*Diagrama UML de deployment mostrando nós físicos, artefatos e canais de comunicação. Representa a visão Engineering + Technology do RM-ODP.*

### 3.2.7. Padrões de Projeto Aplicados (sprints 3 a 5)

*Documente os design patterns utilizados (Repository, Strategy, Factory, DTO etc.) e quais princípios SOLID se aplicam. Justifique a adoção de cada padrão com base em uma necessidade real do projeto.*

## 3.3. Wireframes (sprint 2)

*Posicione aqui as imagens do wireframe construído para sua solução e, opcionalmente, o link para acesso (mantenha o link sempre público para visualização)*

## 3.4. Guia de estilos (sprint 3)

*Descreva aqui orientações gerais para o leitor sobre como utilizar os componentes do guia de estilos de sua solução*

### 3.4.1 Cores

*Apresente aqui a paleta de cores, com seus códigos de aplicação e suas respectivas funções*

### 3.4.2 Tipografia

*Apresente aqui a tipografia da solução, com famílias de fontes e suas respectivas funções*

### 3.4.3 Iconografia e imagens 

*(esta subseção é opcional, caso não existam ícones e imagens, apague esta subseção)*

*posicione aqui imagens e textos contendo exemplos padronizados de ícones e imagens, com seus respectivos atributos de aplicação, utilizadas na solução*

## 3.5 Protótipo de alta fidelidade (sprint 3)

*posicione aqui algumas imagens demonstrativas de seu protótipo de alta fidelidade e o link para acesso ao protótipo completo (mantenha o link sempre público para visualização)*

## 3.6. Modelagem do banco de dados (sprints 2 e 4)

### 3.6.1. Modelo Entidade-Relacionamento (ER) (sprint 2)

*Apresente o modelo ER conceitual com entidades, atributos e relacionamentos. Use notação consistente (Chen ou Crow's Foot — não misture).*

### 3.6.2. Diagrama Entidade-Relacionamento (DER) (sprint 2)

*Posicione aqui o DER com cardinalidades explícitas em ambos os lados de cada relação e identificação de PK/FK. O DER deve ser coerente com o diagrama de classes (3.2.3).*

### 3.6.3. Modelo Relacional e Modelo Físico (sprints 2 e 4)

*Posicione aqui os diagramas de modelos relacionais do banco de dados, apresentando todos os esquemas de tabelas e suas relações. Inclua as migrations DDL numeradas e reproduzíveis (`CREATE TABLE`, `CREATE INDEX`, constraints `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`). Utilize texto para complementar suas explicações quando necessário.*

### 3.6.4. Consultas SQL e lógica proposicional (sprint 2)

*posicione aqui uma lista de consultas SQL compostas, realizadas pelo back-end da aplicação web, com sua respectiva lógica proposicional, descrita conforme template abaixo. Lembre-se que para usar LaTeX em markdown, basta você colocar as expressões entre $ ou $$*

*Template de SQL + lógica proposicional*
#1 | ---
--- | ---
**Expressão SQL** | SELECT * FROM suppliers WHERE (state = 'California' AND supplier_id <> 900) OR (supplier_id = 100); 
**Proposições lógicas** | $A$: O estado é 'California' (state = 'California') <br> $B$: O ID do fornecedor não é 900 (supplier_id ≠ 900) <br> $C$: O ID do fornecedor é 100 (supplier_id = 100)
**Expressão lógica proposicional** | $(A \land B) \lor C$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$(A \land B)$</th> <th>$(A \land B) \lor C$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table>

*Dica: edite a tabela verdade fora do markdown, para ter melhor controle*

## 3.7. WebAPI e endpoints (sprints 3 e 4)

*Utilize um link para outra página de documentação contendo a descrição completa de cada endpoint. Ou descreva aqui cada endpoint criado para seu sistema.* 

*Cada endpoint deve conter endereço, método (GET, POST, PUT, PATCH, DELETE), header, body, formatos de response e os status codes possíveis (200, 201, 204, 400, 401, 403, 404, 409, 422, 500).*

## 3.8. Autenticação, Autorização e Resiliência (sprint 5)

### 3.8.1. Autenticação

*Descreva o fluxo de autenticação implementado: persistência de senha com hash bcrypt/argon2 (parâmetros de custo explícitos e justificados), validação de credenciais e criação de sessão. Senhas em texto plano no banco não são aceitas.*

### 3.8.2. Controle de sessão

*Descreva o controle de sessão baseado em `session id` persistido em tabela própria, com expiração. Se optar por JWT, justifique a escolha explicando os trade-offs (stateless, não revogável, payload exposto).*

### 3.8.3. Autorização

*Descreva as regras de autorização por rota e por operação, baseadas no perfil do usuário autenticado. A verificação deve ocorrer no backend — o frontend nunca é fonte de verdade para autorização.*

### 3.8.4. Estratégias de Resiliência

*Descreva as estratégias aplicadas no tratamento de falhas de rede: timeout, retry com backoff exponencial, circuit breaker e idempotência em operações críticas (`PUT`, `DELETE`, operações de pagamento etc.).*

## 3.9. Matriz de Rastreabilidade (RTM) (sprints 3 a 5)

*A RTM consolida a rastreabilidade completa do sistema. Um elo quebrado invalida toda a cadeia — mantenha-a atualizada a cada sprint. A partir da sprint 3 não deve haver lacunas nos fluxos centrais.*

| Persona | RF    | RN   | Endpoint    | Tela     | Teste | Evidência        |
|---------|-------|------|-------------|----------|-------|------------------|
| ...     | RF001 | RN01 | `/usuarios` | Cadastro | CT02  | print, log, relatório de cobertura |

# <a name="c4"></a>4. Desenvolvimento da Aplicação Web

## 4.1. Primeira versão da aplicação web (sprint 3)

*Descreva e ilustre aqui o desenvolvimento da primeira versão do sistema web. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos.*

## 4.2. Segunda versão da aplicação web (sprint 4)

*Descreva e ilustre aqui o desenvolvimento da segunda versão do sistema web, com foco no que foi consolidado entre a primeira versão funcional e o sistema operacional integrado. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos.*

## 4.3. Versão final da aplicação web (sprint 5)

*Descreva e ilustre aqui o desenvolvimento da versão final do sistema web, com foco em refatorações, correções finais e na camada de autenticação/autorização entregue. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi refinado ou adicionado desde a sprint 4, (b) pendências remanescentes, (c) dificuldades técnicas enfrentadas.*

# <a name="c5"></a>5. Testes

## 5.1. Relatório de testes de integração de endpoints automatizados (sprint 4)

*Liste e descreva os testes automatizados dos endpoints criados e planejados para sua solução, implementados com **Jest**. Cubra as duas abordagens:*

- ***White-box*** *— testes unitários de Service que exercitam ramos internos, exceções e regras de negócio (conhecimento da implementação).*
- ***Black-box*** *— testes de integração dos endpoints via Jest + Supertest, verificando apenas o contrato HTTP (status, body, efeito observável), sem depender da implementação interna.*

*Posicione aqui também o relatório de cobertura de testes Jest se houver (através de link ou transcrito para estrutura markdown).*

## 5.2. Testes de usabilidade (sprint 5)

### 5.2.1. Relatório de testes de guerrilha

*Posicione aqui as tabelas com enunciados de tarefas, etapas e resultados de testes de usabilidade. Ou utilize um link para seu relatório de testes (mantenha o link sempre público para visualização).*

### 5.2.2. Relatório de testes SUS (System Usability Scale)

*Posicione aqui o relatório dos testes SUS realizados.*

# <a name="c6"></a>6. Estudo de Mercado e Plano de Marketing (sprint 4)

## 6.1 Resumo Executivo

*Preencher com até 300 palavras, sem necessidade de fonte*

*Apresente de forma clara e objetiva os principais destaques do projeto: oportunidades de mercado, diferenciais competitivos da aplicação web e os objetivos estratégicos pretendidos.*

## 6.2 Análise de Mercado

*a) Visão Geral do Setor (até 250 palavras)*
*Contextualize o setor no qual a aplicação está inserida, considerando aspectos econômicos, tecnológicos e regulatórios. Utilize fontes confiáveis.*

*b) Tamanho e Crescimento do Mercado (até 250 palavras)*
*Apresente dados quantitativos sobre o tamanho atual e projeções de crescimento do mercado. Utilize fontes confiáveis.*

*c) Tendências de Mercado (até 300 palavras)*
*Identifique e analise tendências relevantes (tecnológicas, comportamentais e mercadológicas) que influenciam o setor. Utilize fontes confiáveis.*

## 6.3 Análise da Concorrência

*a) Principais Concorrentes (até 250 palavras)*
*Liste os concorrentes diretos e indiretos, destacando suas principais características e posicionamento no mercado.*

*b) Vantagens Competitivas da Aplicação Web (até 250 palavras)*
*Descreva os diferenciais da sua aplicação em relação aos concorrentes, sem necessidade de citação de fontes.*


## 6.4 Público-Alvo

*a) Segmentação de Mercado (até 250 palavras)*
Descreva os principais segmentos de mercado a serem atendidos pela aplicação. Utilize bases de dados e fontes confiáveis.*

*b) Perfil do Público-Alvo (até 250 palavras)*
*Caracterize o público-alvo com dados demográficos, psicográficos e comportamentais, incluindo necessidades específicas. Utilize fontes obrigatórias.*


## 6.5 Posicionamento

*a) Proposta de Valor Única (até 250 palavras)*
*Defina de maneira clara o que torna a sua aplicação única e valiosa para o mercado.*

*b) Estratégia de Diferenciação (até 250 palavras)*
*Explique como sua aplicação se destacará da concorrência, evidenciando a lógica por trás do posicionamento.*

## 6.6 Estratégia de Marketing 

*a) Produto/Serviço (até 200 palavras)*
*Descreva as funcionalidades, benefícios e diferenciais da aplicação*

*b) Preço (até 200 palavras)*
*Explique o modelo de precificação adotado e justifique com base nas análises anteriores.*

*c) Praça (Distribuição) (até 200 palavras)*
*Apresente os canais digitais utilizados para distribuir e entregar a aplicação ao público.*

*d) Promoção (até 200 palavras)*
*Descreva as estratégias digitais planejadas, como SEO, redes sociais, marketing de conteúdo e campanhas pagas.*

# <a name="c7"></a>7. Conclusões e trabalhos futuros (sprint 5)

*Escreva de que formas a solução da aplicação web atingiu os objetivos descritos na seção 2 deste documento. Indique pontos fortes e pontos a melhorar de maneira geral.*

*Relacione os pontos de melhorias evidenciados nos testes com planos de ações para serem implementadas. O grupo não precisa implementá-las, pode deixar registrado aqui o plano para ações futuras*

*Relacione também quaisquer outras ideias que o grupo tenha para melhorias futuras*

# <a name="c8"></a>8. Referências (sprints 1 a 5)

## Referências

<a id="ref1"></a>[1] ENDEAVOR. 5 tendências de impacto social na área da tecnologia em 2025. Nidde Digital, 2025. Disponível em: https://niddedigital.com/formacao-empregabilidade-e-diversidade-conheca-5-tendencias-de-impacto-social-na-area-da-tecnologia-em-2025/. Acesso em: 28 abr. 2026.

<a id="ref2"></a>[2] PULSE MAIS. Apresentação Institucional Pulse Mais 2026. São Paulo, 2026. Disponível em: https://pulsemais.org.br. Acesso em: 25 abr. 2026.

<a id="ref3"></a>[3] BISC. Cenário financeiro das ONGs em 2025: como superar desafios e aproveitar oportunidades. Portal do Impacto, 2024. Disponível em: https://www.portaldoimpacto.com/cenario-financeiro-das-ongs-em-2025-como-superar-desafios-e-aproveitar-oportunidades. Acesso em: 23 abr. 2026.

<a id="ref4"></a>[4] FUNDAÇÃO ROBERTO MARINHO; ITAÚ EDUCAÇÃO E TRABALHO. Juventudes fora da escola. Agência Brasil, 2024. Disponível em: https://agenciabrasil.ebc.com.br/educacao/noticia/2024-03/quase-10-milhoes-de-jovens-sem-ensino-basico-estao-fora-da-escola. Acesso em: 28 abr. 2026.

<a id="ref5"></a>[5] FILANTROPIA.ORG. Diferentes formas de captação de recursos para ONGs. 2023. Disponível em: https://www.filantropia.ong/informacao/diferentes-formas-de-capta%C3%A7%C3%A3o-de-recursos-para-ongs. Acesso em: 25 abr. 2026.

<a id="ref6"></a>[6] IBM. IBM SkillsBuild e CIEE oferecem cursos gratuitos de IA e outras tecnologias. IBM Newsroom Brasil, 2025. Disponível em: https://brasil.newsroom.ibm.com/news?item=122963. Acesso em: 28 abr. 2026.

<a id="ref7"></a>[7] CNN BRASIL. CIEE e Google oferecem cursos gratuitos; saiba como se inscrever. 2024. Disponível em: https://www.cnnbrasil.com.br/educacao/ciee-e-google-oferecem-cursos-gratuitos-saiba-como-se-inscrever/. Acesso em: 22 abr. 2026.

Lawton, Shawn. Web Content – WCAG 2. W3C, 20 Outubro 2025. Disponível em: https://www.w3.org/. Acesso em 23 abr. 2026

Barros, Pedro. O que é ACID?. Medium, 4 maio 2016. Disponível em: https://medium.com/opensanca/o-que-%C3%A9-acid-59b11a81e2c6. Acesso em 28 abr 2026

# <a name="c9"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
