# Mapeamento de endpoints - Portal do Aluno

Este documento mapeia os endpoints que o frontend do Portal do Aluno deve consumir para exibir e atualizar os dados do aluno. A base da API e a mesma origem do servidor Express, sem prefixo `/api`.

## Escopo validado

| Item | Definicao |
|---|---|
| Frontend alvo | `public/aluno/index.html` e `public/aluno/script/aluno-script.js` |
| Navegacao | Sidebar com `Meus dados`, `Jornada` e `Comunicados`; tela `Editar` aberta a partir de `Meus dados` |
| Parametro principal | `ra`, inteiro positivo, recebido nas rotas como path param |
| RA atual no prototipo | `101`, usado em `fetch('/alunos/101')` |
| Origem futura do RA | Login/sessao do aluno ou armazenamento local definido pela integracao |

## Telas do Portal do Aluno

| Tela | Identificador no HTML | Objetivo | Dados necessarios |
|---|---|---|---|
| Meus dados | `#screen-dados` | Exibir dados cadastrais, contato e dados pessoais do aluno | Perfil do aluno |
| Editar dados | `#screen-editar` | Atualizar dados de contato editaveis pelo aluno | Perfil atual + payload de atualizacao |
| Jornada | `#screen-jornada` | Exibir trilha do aluno na Pulse Mais, aulas, eventos, certificados e empregabilidade | Jornada, certificados e alertas |
| Comunicados | `#screen-comunicados` | Exibir comunicados/eventos recebidos pelo aluno | Historico de comunicados do aluno |

## Requisitos funcionais relacionados

| RF | Descricao resumida | Tela | Endpoint principal | Status no backend |
|---|---|---|---|---|
| RF001 | Visualizar e editar os proprios dados cadastrais | Meus dados / Editar dados | `GET /alunos/:ra`, `PATCH /alunos/:ra` | Implementado |
| RF005 | Registrar e-mails e telefones do aluno | Editar dados | `PATCH /alunos/:ra` | Implementado |
| RF007 | Exibir historico da jornada do aluno | Jornada | `GET /aluno/:ra/jornada`, `GET /aluno/:ra/certificados` | Implementado |
| RF012 | Exibir alertas de frequencia no portal | Meus dados / Jornada | `GET /aluno/:ra/alertas` | Implementado |
| RF016 / US08 | Exibir historico de comunicados recebidos | Comunicados | `GET /aluno/:ra/comunicados` | Necessario/documentado, ainda nao implementado |

## Relacao endpoint -> tela

| Metodo | Rota | Tela que consome | Quando chamar | Status |
|---|---|---|---|---|
| `GET` | `/alunos/:ra` | Meus dados, Editar dados, cabecalho/sidebar | Ao carregar o portal | Implementado |
| `PATCH` | `/alunos/:ra` | Editar dados | Ao clicar em `Salvar` | Implementado |
| `GET` | `/aluno/:ra/jornada` | Jornada | Ao abrir a tela Jornada ou no carregamento inicial | Implementado |
| `GET` | `/aluno/:ra/certificados` | Jornada | Opcional, se os certificados forem exibidos em componente separado | Implementado |
| `GET` | `/aluno/:ra/alertas` | Meus dados / Jornada | Ao carregar o portal, para decidir se exibe banner de alerta | Implementado |
| `GET` | `/aluno/:ra/comunicados` | Comunicados | Ao abrir a tela Comunicados | Pendente |

## Contratos dos endpoints

### 1. Buscar perfil do aluno

**Metodo:** `GET`  
**Rota:** `/alunos/:ra`  
**Tela:** Meus dados, Editar dados, cabecalho e sidebar  
**Arquivo backend:** `src/routes/aluno.routes.ts`

**Path params**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `ra` | integer | Sim | RA do aluno |

**Request body:** nao se aplica.

**Resposta 200**

```json
{
  "ra": 101,
  "nome": "Carlos Sales",
  "cpf": "12345678900",
  "foto": "foto.png",
  "data_nasc": "2000-01-01",
  "id_turma": 1,
  "status": true,
  "genero": "Masculino",
  "email_primario": "carlos@email.com",
  "email_secundario": "carlos.secundario@email.com",
  "tel_primario": "11999999999",
  "tel_secundario": "11988888888",
  "cep": null,
  "endereco": null,
  "renda_familiar": null
}
```

**Respostas de erro**

| Status | Body |
|---|---|
| `400` | `{ "error": "RA invalido." }` |
| `404` | `{ "error": "Aluno nao encontrado." }` |
| `500` | `{ "error": "Erro interno ao buscar aluno." }` |

**Mapeamento para o front**

| Campo API | Elemento/tela |
|---|---|
| `nome` | `#studentName`, `#editarTitle`, chip da sidebar |
| `ra` | `#studentRa`, textos `RA` no cabecalho |
| `email_primario` | `#studentEmail`, `#editEmail` |
| `email_secundario` | `#studentEmail2`, `#editEmail2` |
| `tel_primario` | `#studentPhone`, `#editPhone` |
| `tel_secundario` | `#studentPhone2`, `#editPhone2` |
| `genero` | `#gender` |
| `data_nasc` | `#birthDate`, formatar para `dd/mm/aaaa` |
| `id_turma` | `#studentClass`; se precisar do nome da turma, usar `GET /aluno/:ra/jornada` |
| `status` | badge de status do perfil |
| `cpf` | `#cpf`, somente leitura |
| `cep`, `endereco`, `renda_familiar` | `#cep`, `#street`, `#income`; hoje podem retornar `null` |

### 2. Atualizar dados do aluno

**Metodo:** `PATCH`  
**Rota:** `/alunos/:ra`  
**Tela:** Editar dados  
**Arquivo backend:** `src/routes/aluno.routes.ts`

**Path params**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `ra` | integer | Sim | RA do aluno |

**Headers**

```http
Content-Type: application/json
```

**Payload recomendado para o Portal do Aluno**

Enviar apenas os campos editaveis na tela atual:

```json
{
  "email_primario": "novo.email@email.com",
  "email_secundario": "email.alternativo@email.com",
  "tel_primario": "11999999999",
  "tel_secundario": "11988888888"
}
```

**Campos aceitos pelo backend atual**

`foto`, `data_nasc`, `id_turma`, `status`, `genero`, `email_primario`, `email_secundario`, `tel_primario`, `tel_secundario`, `cep`, `endereco`, `renda_familiar`.

Para respeitar a RN010/RN011 no frontend, a tela do aluno deve enviar somente contato e dados cadastrais permitidos, sem expor edicao de jornada, frequencia, empregabilidade, CPF ou RA.

**Resposta 200**

```json
{
  "message": "Dados atualizados com sucesso."
}
```

**Respostas de erro**

| Status | Body |
|---|---|
| `400` | `{ "error": "RA invalido." }` |
| `400` | `{ "error": "Informe ao menos um campo para atualizar." }` |
| `400` | `{ "error": "Campos invalidos para atualizacao.", "campos": ["cpf"] }` |
| `404` | `{ "error": "Aluno nao encontrado." }` |
| `500` | `{ "error": "Erro interno ao tentar alterar dados." }` |

### 3. Buscar jornada do aluno

**Metodo:** `GET`  
**Rota:** `/aluno/:ra/jornada`  
**Tela:** Jornada  
**Arquivo backend:** `src/routes/jornadaRoutes.ts`

**Path params**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `ra` | integer | Sim | RA do aluno |

**Request body:** nao se aplica.

**Resposta 200**

```json
{
  "ra": 101,
  "nome": "Carlos Sales",
  "turmas": [
    {
      "id_turma": 1,
      "nome_turma": "Carreira Tech em IA",
      "data_inicio": "2026-02-01",
      "data_fim": "2026-12-01",
      "status": "Em andamento"
    }
  ],
  "aulas": [
    {
      "id_aula": 10,
      "tema": "Introducao a programacao",
      "data": "2026-03-07",
      "frequencia": true
    }
  ],
  "eventos": [
    {
      "id_evento": 5,
      "tema": "Speed Mentoring",
      "data": "2026-05-02",
      "categoria": "Mentoria",
      "frequencia": true
    }
  ],
  "certificados": [
    {
      "id_certificado": 2,
      "nome": "Certificado de Conclusao",
      "data": "2026-06-30"
    }
  ],
  "empregabilidade": {
    "status": "Empregado",
    "empresa": "Tech Corp",
    "cargo": "Desenvolvedor Jr.",
    "data_inicio": "2026-08-01",
    "faixa_salarial": "3001-5000"
  }
}
```

**Respostas de erro**

| Status | Body |
|---|---|
| `404` | `{ "error": "Aluno nao encontrado." }` |
| `500` | `{ "error": "Erro interno ao buscar jornada do aluno." }` |

**Uso no front**

Usar `turmas`, `aulas`, `eventos` e `certificados` para substituir os itens estaticos da lista `.trilha`. Filtros de busca/status podem ser feitos no frontend na primeira integracao.

### 4. Buscar certificados do aluno

**Metodo:** `GET`  
**Rota:** `/aluno/:ra/certificados`  
**Tela:** Jornada  
**Arquivo backend:** `src/routes/jornadaRoutes.ts`

Este endpoint e opcional para a primeira integracao porque `GET /aluno/:ra/jornada` ja retorna `certificados`. Ele deve ser usado se a tela ganhar uma area especifica de certificados.

**Path params**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `ra` | integer | Sim | RA do aluno |

**Resposta 200**

```json
{
  "ra": 101,
  "certificados": [
    {
      "id_certificado": 2,
      "nome": "Certificado de Conclusao",
      "data": "2026-06-30"
    }
  ]
}
```

**Respostas de erro**

| Status | Body |
|---|---|
| `404` | `{ "error": "Aluno nao encontrado." }` |
| `500` | `{ "error": "Erro interno ao buscar certificados." }` |

### 5. Buscar alertas do aluno

**Metodo:** `GET`  
**Rota:** `/aluno/:ra/alertas`  
**Tela:** Meus dados ou Jornada, em banner/aviso de frequencia  
**Arquivo backend:** `src/routes/jornadaRoutes.ts`

**Path params**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `ra` | integer | Sim | RA do aluno |

**Request body:** nao se aplica.

**Resposta 200**

```json
{
  "ra": 101,
  "nome": "Carlos Sales",
  "frequencia_percentual": 88.5,
  "limite_frequencia_percentual": 95,
  "exibir_banner": true,
  "mensagem": "Sua frequencia esta abaixo do limite esperado. Procure a equipe pedagogica para regularizar sua situacao.",
  "alertas": [
    {
      "id_alerta": 1,
      "tipo": "frequencia",
      "status": "ativo",
      "descricao": "Frequencia abaixo do limite exigido.",
      "data_alerta": "2026-05-20"
    }
  ]
}
```

**Respostas de erro**

| Status | Body |
|---|---|
| `400` | `{ "error": "ra invalido." }` |
| `404` | `{ "error": "Aluno nao encontrado." }` |
| `501` | `{ "error": "Camada service de alertas do aluno ainda nao implementada." }` |
| `500` | `{ "error": "Erro interno ao buscar alertas do aluno." }` |

**Uso no front**

Se `exibir_banner` for `true`, exibir a mensagem no topo da tela principal ou da Jornada. Se for `false`, nao renderizar alerta.

### 6. Buscar comunicados do aluno

**Metodo:** `GET`  
**Rota proposta:** `/aluno/:ra/comunicados`  
**Tela:** Comunicados  
**Status:** necessario/documentado, ainda nao implementado no backend atual.

O portal possui a tela `#screen-comunicados`, mas hoje os cards sao mockados em `public/aluno/script/aluno-script.js`. O backend tem `POST /gestor/comunicados`, usado pela equipe para registrar/enviar comunicados, mas nao existe endpoint para o aluno listar o historico recebido.

**Path params**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `ra` | integer | Sim | RA do aluno |

**Query params opcionais**

| Parametro | Tipo | Obrigatorio | Descricao |
|---|---|---|---|
| `q` | string | Nao | Busca textual por titulo/conteudo |
| `mes` | integer | Nao | Mes de envio, de `1` a `12` |

**Request body:** nao se aplica.

**Resposta 200 proposta**

```json
{
  "ra": 101,
  "comunicados": [
    {
      "id_comunicado": 7,
      "titulo": "Speed Mentoring",
      "conteudo": "Inscricoes abertas para o evento de mentoria.",
      "promotor": "Pulse Mais",
      "data_envio": "2026-05-02T10:00:00.000Z",
      "categoria": "evento",
      "imagem_url": null
    }
  ]
}
```

**Respostas de erro propostas**

| Status | Body |
|---|---|
| `400` | `{ "error": "RA invalido." }` |
| `404` | `{ "error": "Aluno nao encontrado." }` |
| `500` | `{ "error": "Erro interno ao buscar comunicados." }` |

**Dependencia tecnica**

Para esse endpoint ficar implementavel sem ambiguidade, o banco precisa ter uma fonte consultavel de comunicados recebidos por aluno. O codigo atual registra `POST /gestor/comunicados`, mas a migration versionada em `src/database/migration/migration.sql` nao declara uma tabela `comunicado` nem uma tabela de destinatarios por aluno.

## Endpoint relacionado, mas nao consumido diretamente pelo Portal do Aluno

### Enviar comunicado pela equipe

**Metodo:** `POST`  
**Rota:** `/gestor/comunicados`  
**Tela relacionada:** tela de Comunicados da equipe gestora/coordenadora  
**Uso para o aluno:** alimenta a origem dos comunicados, mas o Portal do Aluno nao deve chamar este endpoint.

**Headers**

```http
Content-Type: application/json
x-perfil: gestor
```

**Request body**

```json
{
  "titulo": "Hackathon Pulse Mais 2026",
  "conteudo": "Confirme sua presenca ate 20/06.",
  "destinatarios": "ativos"
}
```

**Resposta 201**

```json
{
  "message": "Comunicado enviado e registrado com sucesso."
}
```

## Ordem recomendada de consumo no frontend

1. Ao carregar o portal, obter o RA do aluno.
2. Chamar `GET /alunos/:ra` e preencher cabecalho, sidebar, `Meus dados` e formulario de edicao.
3. Chamar `GET /aluno/:ra/alertas` e renderizar ou ocultar o banner de frequencia.
4. Ao clicar em `Salvar` na tela de edicao, chamar `PATCH /alunos/:ra` e depois recarregar `GET /alunos/:ra` para confirmar os dados persistidos.
5. Ao abrir `Jornada`, chamar `GET /aluno/:ra/jornada`.
6. Ao abrir `Comunicados`, manter mock temporario ou implementar antes `GET /aluno/:ra/comunicados`.

## Pontos de atencao para a integracao

| Ponto | Decisao |
|---|---|
| RA fixo | Substituir `fetch('/alunos/101')` por uma origem unica de RA quando login/sessao estiver definido |
| Dados mockados | Remover o uso de `prototypeStudent` como fonte principal; manter apenas fallback visual, se desejado |
| Formato de data | Converter datas ISO (`yyyy-mm-dd`) para `dd/mm/yyyy` na apresentacao |
| Campos nulos | Exibir `-` ou texto vazio quando `cep`, `endereco` e `renda_familiar` vierem `null` |
| Edicao | Enviar ao backend somente campos presentes na tela de edicao |
| Comunicados | Criar endpoint de listagem antes de substituir os cards mockados |

## Checklist da task

| Criterio | Status |
|---|---|
| Endpoints mapeados | Concluido |
| Metodos HTTP identificados | Concluido |
| Parametros documentados | Concluido |
| Payloads de requisicao conhecidos | Concluido |
| Payloads de resposta conhecidos | Concluido |
| Relacao endpoint -> tela definida | Concluido |
| Telas do Portal do Aluno definidas | Concluido |
| Requisitos funcionais validados | Concluido |
| Estrutura de navegacao conhecida | Concluido |
| Lacunas para integracao registradas | Concluido |
