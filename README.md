# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="/assets/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
</p>

# Nome do projeto

## Nome do grupo

## :student: Integrantes: 
- <a href="https://www.linkedin.com/in/raphaela-rodrigues-luvizotto/">Enzo Ferrer Campoi</a>
- <a href="https://www.linkedin.com/in/lucas-andrade-sva?utm_source=share_via&utm_content=profile&utm_medium=member_android">Lucas Andrade Silva </a>
- <a href="www.linkedin.com/in/melissa-leonel-d-angelo-389845405">Melissa Leonel D'Angelo</a> 
- <a href="https://www.linkedin.com/in/ana-camily-figueiredo-1125a83b1?utm_source=share_via&utm_content=profile&utm_medium=member_ios">Ana Camily Figueiredo dos Santos</a> 
- <a href="www.linkedin.com/in/miguel-rodrigues-1b72863b0">Miguel Augusto Evelin Freire Rodrigues</a>
- <a href="https://www.linkedin.com/in/igor-dasilva-rodrigues/">Igor da Silva Rodrigues</a> 
- <a href="www.linkedin.com/in/samuel-chen-7244893b6">Samuel Yenyu Chen </a>
- <a href="https://www.linkedin.com/in/raphaela-rodrigues-luvizotto/">Raphaela Rodrigues Luvizotto</a>

## :teacher: Professores:
### Orientador(a) 
- <a href="https://www.linkedin.com/in/juliastateri/?locale=pt">Julia Stateri </a>
### Instrutores
- <a href="https://www.linkedin.com/in/zotovici/">Andrea Zotovici </a>
- <a href="https://www.linkedin.com/in/fabiocassiosouza/">Fabio Cassio </a> 
- <a href="https://www.linkedin.com/in/fernando-pizzo-208b526a/">Fernando Pizzo </a> 
- <a href="https://www.linkedin.com/in/vanunes/">Vanessa Nunes </a>
- <a href="hps://www.linkedin.com/in/anacristinadossantos/">Ana Cristina </a>


## 📝 Descrição

A Pulse Mais é uma organização da sociedade civil, sem fins lucrativos, que capacita jovens de baixa renda para carreiras em tecnologia por meio de cursos, mentorias, bolsas de estudo e uma rede de empregabilidade. Desde 2022, mais de 1.100 jovens passaram por suas iniciativas, e 74 conquistaram emprego na área até o final de 2025. Trata-se de um impacto crescente, que precisa ser medido, planejado e comprovado junto a parceiros e doadores.

Apesar dos resultados, a instituição enfrenta um desafio crítico na gestão de seus dados internos. As informações de alunos e ex-alunos encontram-se fragmentadas em múltiplas planilhas, organizadas por projeto e ano, sem integração entre si. Essa estrutura dificulta o acesso rápido às informações, aumenta a dependência do conhecimento individual dos colaboradores e compromete a análise histórica dos indicadores de impacto, reduzindo a capacidade de tomar decisões estratégicas baseadas em dados confiáveis.

Para solucionar esse problema, a equipe Nexus desenvolveu uma aplicação web que funciona como Single Source of Truth (SSOT) da instituição: um ambiente único que centraliza toda a jornada do estudante, incluindo frequência em aulas e eventos, desempenho, certificados e situação de empregabilidade, desde o ingresso até a inserção no mercado de trabalho. A plataforma substitui as planilhas atuais e passa a ser o registro oficial da organização.

O acesso à aplicação é dividido em quatro perfis, cada um com permissões específicas:

- **Gestor:** acompanha métricas e indicadores de impacto em um dashboard consolidado;
- **Coordenador(a):** registra desempenho, frequência e dados de empregabilidade dos alunos;
- **Psicólogo(a):** mantém o prontuário de acompanhamento dos alunos;
- **Aluno:** visualiza sua jornada no portal e mantém seus dados cadastrais atualizados.

Destaca-se o tratamento dado às informações sensíveis: o prontuário psicológico é isolado dos demais perfis e acessível exclusivamente pela psicóloga, preservando o sigilo desses registros. A plataforma conta ainda com filtros avançados de segmentação e alertas de risco de evasão, que permitem à equipe atuar de forma preventiva antes do abandono do programa.

A solução foi desenvolvida com HTML, CSS e JavaScript no front-end, Node.js no back-end e banco de dados relacional SQL. A migração das planilhas existentes para o banco de dados é realizada por meio de scripts de importação, garantindo a preservação de todo o histórico da instituição.

O sucesso do projeto é avaliado por critérios mensuráveis: migração de 100% dos dados críticos sem perda de integridade, redução de pelo menos 45% no tempo de geração do relatório mensal de impacto e zero registros duplicados após a consolidação das planilhas. Dessa forma, a plataforma contribui para a eficiência operacional, a sustentabilidade da ONG e a ampliação do impacto social promovido pela Pulse Mais.


## 📝 Link de demonstração

_Coloque aqui o link para o vídeo de demonstração do projeto_

## 📁 Estrutura de pastas

Dentre os arquivos e pastas presentes na raiz do projeto, definem-se:

- <b>assets</b>: aqui estão os arquivos relacionados a elementos não-estruturados deste repositório, como imagens.

- <b>document</b>: aqui estão todos os documentos do projeto, como o Web Application  Document (WAD) bem como documentos complementares, na pasta "other".

- <b>src</b>: Todo o código fonte criado para o desenvolvimento do projeto de aplicação web.

- <b>README.md</b>: arquivo que serve como guia introdutório e explicação geral sobre o projeto e a aplicação (o mesmo arquivo que você está lendo agora).

## 💻 Configuração para desenvolvimento e execução do código

*Acrescentar as informações necessárias sobre pré-requisitos (IDEs, bibliotecas, serviços etc.) e instalação básica do projeto, descrevendo eventuais versões utilizadas. Colocar um passo a passo de como o leitor pode baixar o código e executar a aplicação a partir de sua máquina local.*

*exemplo de instruções*

Aqui encontram-se todas as instruções necessárias para a instalação de todos os programas, bibliotecas e ferramentas imprescindíveis para a configuração do ambiente de desenvolvimento.

1. Baixar e instalar o node.js: [https://nodejs.org/pt-br/](https://nodejs.org/pt-br/) (versão 16.15.1 LTS)
2. Clone o repositório em questão.
3. No modo administrador, abra o "prompt de comando" ou o "terminal" e, após, abra a pasta "src/backend" no diretório raiz do repositório clonado e digite o segundo comando:

```sh
npm install
```

Isso instalará todas as dependências definidas no arquivo <b>package.json</b> que são necessárias para rodar o projeto. Agora o projeto já está pronto para ser modificado. Caso ainda deseje iniciar a aplicação, digite o comando abaixo no terminal:

```sh
npm start
```
5. Agora você pode acessar a tela de login compartilhada pelos quatro perfis através do link http://localhost:3000/login.html
6. O servidor está online.

### Credenciais iniciais

O acesso exige o perfil, o e-mail ou a chave primária (RA para aluno e RM para os demais perfis) e a senha. Após executar `npm run migrate`, os registros existentes recebem uma senha inicial individual no formato `Nexus@<RA/RM>`. Exemplos para a base de desenvolvimento:

| Perfil | Identificador | Senha inicial |
|---|---:|---|
| Aluno | `101` | `Nexus@101` |
| Coordenadora | `1001` | `Nexus@1001` |
| Gestor | `2001` | `Nexus@2001` |
| Psicóloga | `3001` | `Nexus@3001` |

As senhas são persistidas somente como hash bcrypt pelo PostgreSQL/`pgcrypto`. Configure `AUTH_SECRET` no `.env` com um valor longo e aleatório; o servidor recusa o segredo padrão em produção.

## 🗃 Histórico de lançamentos

* 0.5.0 - XX/XX/2024
    * 
* 0.4.0 - XX/XX/2024
    * 
* 0.3.0 - XX/XX/2024
    * 
* 0.2.0 - XX/XX/2024
    * 
* 0.1.0 - XX/XX/2024
    *

## 📋 Licença/License
```
Alunos inteli (remover essa observação do readme.md após leitura e execução, junto com o link para o tutorial):

1. Siga o tutorial para criação da licença: https://drive.google.com/file/d/1hXWLHUhjBkPVuGqeE2LZKozFntnJZzlx/view
```

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/Intelihub/Template_M2/">MODELO GIT INTELI</a> by <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.yggbrasil.com.br/vr">Inteli, Nome do integrante 1, Nome do integrante 2, Nome do integrante 3, Nome do integrante 4, Nome do integrante 5, Nome do integrante 6, Nome do integrante 7</a> is licensed under <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>

