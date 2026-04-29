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

*Preencha com até 400 palavras*

*Posicione aqui o modelo de 5 Forças de Porter para sustentar o contexto da indústria.*

### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

*Preencha com até 100 palavras – sem necessidade de fonte*

*Apresente uma visão geral da situação do parceiro com base na matriz SWOT (forças, fraquezas, oportunidades e ameaças). Foque na relação com os concorrentes e o posicionamento da instituição.*

### 2.1.3. Solução (sprints 1 a 5)

*Explique detalhadamente os seguintes aspectos (até 60 palavras por item):*
1. Problema a ser resolvido
2. Dados disponíveis (mencionar fonte e conteúdo; se não houver, indicar “não se aplica”)
3. Solução proposta
4. Forma de utilização da solução
5. Benefícios esperados
6. Critério de sucesso e como será avaliado

### 2.1.4. Value Proposition Canvas (sprint 1): 
*Sem limite de palavras – usar template do curso*

*Elaborar o Value Proposition Canvas com base na proposta de solução definida.*

### 2.1.5. Matriz de Riscos do Projeto (sprint 1)

*Sem limite de palavras – usar template do curso*

*Registre na matriz os riscos identificados no projeto.*

## 2.2. Personas (sprint 1)

*Posicione aqui suas Personas em forma de texto markdown com imagens, ou como imagem de template preenchido. Atualize esta seção ao longo do módulo se necessário.*

## 2.3. User Stories (sprints 1 a 5)

Identificação | US01
--- | ---
Persona | Denise Soares
User Story | “Eu, como coordenadora administrativa, quero centralizar as informações em uma única plataforma para um melhor gerenciamento da jornada dos alunos.”
Critério de aceite 1 | CR1: Dado que a coordenadora acessa a plataforma, quando ela abre o dashboard então o sistema exibe os dados pessoais dos alunos.
Critério de aceite 2 | CR2: Dado que a coordenadora acessa a plataforma, quando ela abre o dashboard então o sistema exibe a quantidade de alunos em cada jornada.
Critérios INVEST | <ul><li>I: O cadastro e a exibição centralizada podem ser desenvolvidos de forma autônoma, com dados mockados se necessário, de forma que não depende de nenhuma outra US para ser implementada.</li><li>N: Os dados exibidos no dashboard são abertos à discussão, além disso, os detalhes de UI também podem ser negociados.</li><li>V: Entrega valor imediato ao usuário ao eliminar planilhas fragmentadas, dessa forma, os gestores passam a ter visão completa sem retrabalho manual.</li><li>E: A feature possui complexidade baixa, portanto a equipe será capaz de dividir-la bem em tasks objetivas.</li><li>S: Foca apenas no dashboard de visualização central, sem incluir edição, filtros avançados ou perfis detalhados funcionalidades .</li><li>T: Testável pela verificação de se os dados dos alunos aparecem no dashboard e se os contadores por etapa da jornada são exibidos corretamente. 

Identificação | US02
--- | ---
Persona | Denise Soares
User Story | “Eu, como coordenadora administrativa, quero acessar o dashboard para atualizar os dados dos alunos.”
Critério de aceite 1 | CR1: Dado que a coordenadora acesse a plataforma, quando ela abre o perfil do aluno então o sistema exibe informações sobre a carreira do aluno.
Critério de aceite 2 | CR2: Dado que a coordenadora acesse o perfil do aluno, quando ela alterar os dados dos alunos então o sistema será completamente atualizado.
Critérios INVEST | <ul><li>I: A funcionalidade de edição de perfil é isolada e não bloqueia outras histórias.</li><li>N: Quais campos são editáveis, a ordem de exibição, validações específicas são todos negociáveis.</li><li>V: Garante que a coordenadora possa corrigir e enriquecer dados sem recorrer a planilhas externas, eliminando o retrabalho.</li><li>E: Esforço técnico necessário para a implementação do formulário de edição com validações e página de perfil.</li><li>S: Cobre apenas visualização e edição de dados pessoais e de carreira, sem incluir histórico de alterações ou upload de documentos.</li><li>T: Pode ser validada conferindo se os dados editados são salvos corretamente, se mensagens de erro aparecem para campos obrigatórios e se a atualização é refletida na interface. 

Identificação | US03
--- | ---
Persona |  Carlos Sales
User Story | “Eu, como aluno, quero ter acesso ao meu histórico completo da minha jornada na Pulse Mais para acompanhar a minha trajetória.”
Critério de aceite 1 | CR1: Dado que o aluno acessa a plataforma, quando abrir seu perfil então poderá ter acesso aos programas nos quais ele participou, com nome, período e status de conclusão.
Critério de aceite 2 | CR2: Dado que a equipe registrou a situação de empregabilidade do aluno, quando o aluno acessa seu perfil, então o sistema exibe o status atual de empregabilidade.
Critérios INVEST | <ul><li>I: O portal do aluno consome dados já existentes no sistema e pode ser implementado sem bloquear ou depender de histórias de gestão interna.</li><li>N: O layout da seção, a forma de apresentação do histórico (linha do tempo, lista, cards) e quais informações são destacadas podem ser discutidos com a equipe de design e UX para melhor se adaptar à esse público.</li><li>V: Devolve ao jovem a visibilidade da própria trajetória, aumentando o engajamento com a instituição e facilitando que ele use essas informações em processos seletivos.</li><li>E: A equipe deverá desenvolver a interface de visualização com os dados dos alunos, o que pode ser dividido bem entre a equipe.</li><li>S: É focada exclusivamente na visualização pelo aluno, sem incluir edição de dados de jornada.</li><li>T: Pode ser testada verificando se os programas cursados aparecem com nome, período e status corretos, e se o status de empregabilidade registrado pela equipe é exibido no perfil do aluno. 

Identificação | US04
--- | ---
Persona | Carlos Sales
User Story |  “Eu, como aluno, quero registrar um e-mail primário, um e-mail secundário, um telefone primário e um telefone secundário no meu perfil para não perder nenhuma informação importante.”
Critério de aceite 1 | CR1: Dado que o aluno acessa a plataforma, quando ela editar seu perfil então o sistema possibilitará a opção de colocar mais de um celular e e-mail.
Critério de aceite 2 | CR2: Dado que um gestor acesse o perfil de um aluno, quando for verificar seus dados, então será exibido o e-mail secundário e o celular secundário, caso o aluno tenha adicionado.
Critérios INVEST | <ul><li>I: Trata exclusivamente de dados de contato no formulário de perfil, sem depender de histórico, empregabilidade ou saúde mental. </li><li>N: Limites de quantidade de contatos, obrigatoriedade do e-mail secundário podem ser ajustados.</li><li>V: Reduz risco de perda de contato com o jovem, especialmente importante em momentos críticos como oportunidades de emprego, garantindo a eficiência da rede de relacionamento da Pulse Mais. </li><li>E: A complexidade da feature abordada é baixa, portanto o setor de desenvolvimento é capaz de compreender e dividi-la em poucas, porém pontuais tasks.</li><li>S: Consiste apenas na adição de campos de contato secundários. Não inclui qualquer outra lógica além do armazenamento. </li><li>T: Pode ser testada conferindo se os campos secundários aparecem na edição, se os dados são salvos e exibidos corretamente, e se formatos inválidos são rejeitados com mensagem de erro clara. 

Identificação | US05
--- | ---
Persona | Gabriely Rodrigues
User Story | “Eu, como psicóloga, quero registrar e acessar os dados que abordam a saúde mental dos alunos de forma privada, para acompanhar o emocional de cada jovem."
Critério de aceite 1 | CR1: Dado que a psicóloga acessa os dados de um aluno, quando ela abre a seção de saúde mental, então poderá visualizar o histórico completo de atendimentos e observações registradas, acessível somente aos psicólogos da Pulse Mais.
Critério de aceite 2 | CR2: Dado que a psicóloga possa registrar as informações da saúde mental dos alunos, quando ela for editar os dados, então o sistema salvará as alterações e deixará disponível para os outros psicológicos visualizarem.
Critério de aceite 3 | CR3: Dado que um usuário sem ser um psicólogo tenta acessar a seção de saúde mental, quando a requisição é feita, então o sistema nega o acesso.
Critérios INVEST |<ul><li>I: Possui seu próprio modelo de dados e regras de permissão, podendo ser desenvolvida sem impactar ou depender dos demais módulos do sistema.</li><li>N: Os níveis do indicador geral, a estrutura do prontuário e os campos obrigatórios são negociáveis.</li><li>V: Protege a privacidade dos jovens, oferece à psicóloga um ambiente seguro para registros clínicos e dá à gestão visibilidade preventiva.</li><li>E: A tarefa é simples de ser coomprendida, envolvendo o desenvolvimento de controle de permissões por perfil.</li><li>S: Focada em registro, visualização e controle de acesso ao prontuário. Não inclui notificações automáticas de alerta à gestão, relatórios estatísticos de saúde mental ou integração com sistemas externos. </li><li>T: É possível verificar se a psicóloga acessa o conteúdo completo e se o acesso sem permissão é bloqueado corretamente pelo sistema.


Identificação | US06
--- | ---
Persona | Denise Soares
User Story | “Eu, como coordenadora administrativa, quero um filtro que mostre apenas os alunos que correspondam ao mesmo grupo, como idade, situação de empregabilidade, gênero e entre outros, para facilitar a organização e economizar tempo.”
Critério de aceite 1 | CR1: Dado que a coordenadora busca por um grupo específico de alunos, quando ela aplica um ou mais filtros disponíveis, então o sistema retorna apenas os alunos que atendem aos critérios selecionados.
Critério de aceite 2 | CR2: Dado que nenhum aluno corresponde aos filtros aplicados, quando a busca é executada, então o sistema informa que não há alunos correspondentes.

Identificação | US07
--- | ---
Persona | Denise Soares
User Story | “Eu, como coordenadora administrativa, quero registrar a conquista de emprego de um aluno para monitorar os índices de empregabilidade da instituição, sendo permitido apenas um emprego por vez.”
Critério de aceite 1 | CR1: Dado que a coordenadora acessa o perfil de um aluno, quando ela registra um novo emprego, então o sistema salva o registro e atualiza o status do aluno para o Empregado.
Critério de aceite 2 | CR2: Dado que o aluno já possui um emprego ativo registrado, quando a gestora tenta registrar um novo emprego, então o sistema solicita que o emprego anterior seja encerrado antes de adicionar um novo. 

Identificação | US08
--- | ---
Persona | Carlos Sales
User Story |  “Eu, como aluno, quero receber notificações na plataforma quando a equipe registrar uma nova oportunidade de emprego compatível com meu perfil, para não perder chances de colocação no mercado de trabalho.”
Critério de aceite 1 | CR1: Dado que a gestora registra uma nova oportunidade de emprego na plataforma, quando ela conclui as informações da vaga, então o sistema notifica os alunos com status ativo cujo perfil seja compatível com a oportunidade.
Critério de aceite 2 | CR2: Dado que o aluno acessa seu portal, quando ele visualiza a seção de notificações, então o sistema exibe as oportunidades recebidas. 

Identificação | US09
--- | ---
Persona | Denise Soares
User Story | “Eu, como coordenadora administrativa, quero registrar e visualizar alertas de risco de evasão de um aluno com base em critérios como faltas consecutivas ou baixo engajamento, para agir preventivamente antes que o jovem abandone o programa.”
Critério de aceite 1 | CR1: Dado que um aluno atinge mais de 5% de faltas ou deixa de entregar duas ou mais atividades consecutivas, quando o sistema processa os registros de frequência, então um alerta de risco de evasão é gerado automaticamente.
Critério de aceite 2 | CR2: Dado que uma gestora acesse a plataforma, quando for verificar a presença dos alunos para uma atividade, então o sistema destacará os alunos que não a realizaram.

Identificação | US10
--- | ---
Persona | Denise Soares
User Story | “Eu, como coordenadora administrativa, quero importar arquivos CSV seguindo um modelo definido pela plataforma para migrar dados históricos das planilhas para o sistema de forma organizada, sem risco de sobrescrever registros já existentes.”
Critério de aceite 1 | CR1: Dado que a gestora acessa a funcionalidade de importação e faz o upload de um CSV no modelo correto, quando o sistema processa o arquivo, então os registros são importados e exibidos na listagem de alunos.
Critério de aceite 2 | CR2: Dado que o arquivo CSV importado conflite com dados já existentes no sistema, quando o processamento identifica o conflito, então o sistema alerta a gestora indicando quais registros conflitam e os dados não são sobrescritos.

# <a name="c3"></a>3. Projeto da Aplicação Web (sprints 1 a 5)

## 3.1. Requisitos do Sistema (sprints 1 a 5)

*Esta seção formaliza o que o sistema deve fazer, sob quais regras e com quais qualidades. Atualize a cada sprint conforme os requisitos evoluem.*

### 3.1.1. Requisitos Funcionais (sprint 1, refinar até sprint 5)

*Liste os RF numerados de forma objetiva e verificável. Cada RF deve poder ser convertido em caso de teste.*

| ID    | Descrição | Prioridade | Status       |
|-------|-----------|------------|--------------|
| RF001 | ...       | Alta       | Implementado |
| RF002 | ...       | Média      | Planejado    |

### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

*Numere e redija as RN de forma implementável e testável. Toda RN deve ter pelo menos um teste automatizado associado a partir da sprint 3.*

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | ...       | RF001        |
| RN02 | ...       | RF001        |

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

_Incluir as principais referências de seu projeto, para que seu parceiro possa consultar caso ele se interessar em aprofundar. Um exemplo de referência de livro e de site:_<br>

Lawton, Shawn. Web Content – WCAG 2. W3C, 20 Outubro 2025. Disponível em: https://www.w3.org/. Acesso em 23 abr. 2026

Barros, Pedro. O que é ACID?. Medium, 4 maio 2016. Disponível em: https://medium.com/opensanca/o-que-%C3%A9-acid-59b11a81e2c6. Acesso em 28 abr 2026

# <a name="c9"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
