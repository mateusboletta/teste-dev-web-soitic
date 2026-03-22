# Soitic Agendamentos

Sistema de gestão de agendamentos clínicos desenvolvido em React, TypeScript e Tailwind CSS para o teste técnico da SOITIC.

## Pré-requisitos (Windows)

O projeto foi desenvolvido em ambiente Windows. Para sua execução, é necessário:

1. **Node.js**: Certifique-se de ter o Node.js instalado (versão LTS recomendada).
2. **Permissão de Scripts (PowerShell)**: Caso o terminal do VS Code bloqueie a execução de comandos npm/npx, execute o seguinte comando no PowerShell como Administrador ou no próprio terminal do VSCode para liberar o ambiente:

```
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Instalação e Configuração (VSCode)

1. Instale as dependências 

```
npm install
```

2. Inicialize o Banco de Dados (Backend) 
```
npm run backend
```

3. Inicializar a Interface (Frontend)
```
npm run dev
```

4. Acessar o Link localhost

## Funcionalidades

* **CRUD** de agendamentos .

* **Filtros** por nome de paciente e status de consulta.

* **Ordenação** cronológica de atendimentos.

* **Dashboard** de estatísticas automáticas.

* Suporte a **Modo Escuro** (Dark Mode).

## Arquitetura e Decisões Técnicas

### 1. Componentes Stack

* **React + Vite:** Escolhido pela velocidade de desenvolvimento e pelo sistema de Hot Module Replacement (HMR), que torna o ciclo de feedback quase instantâneo.

* **TypeScript:** Fundamental para garantir a integridade dos dados de agendamento. O uso de interfaces para os agendamentos evitou erros comuns de "propriedade indefinida" durante o desenvolvimento.

* **Tailwind CSS:** Utilizado para criar um design responsivo e o suporte a Dark Mode de forma extremamente rápida, sem a necessidade de arquivos CSS gigantescos e de difícil manutenção.

### 2. Gerenciamento de Estado e Dados

* **JSON Server:** Adotado como uma ferramenta de Mock API para simular um backend real. Isso permitiu o uso de verbos HTTP (GET, POST, PUT, DELETE) e testar a persistência dos dados de forma prática. Mantendo a Alteração em tempo real da appointments.json

### 3. Ferramentas e Ecossistema (Tooling)
* **Visual Studio Code (VS Code):** O editor principal de desenvolvimento, potencializado por extensões de ESLint, Prettier e Tailwind CSS IntelliSense para garantir um código limpo e padronizado.

* **Node.js (LTS):** Utilizado como ambiente de execução para o gerenciamento de pacotes (NPM) e para rodar o servidor de desenvolvimento e o mock de backend.

* **Lucide React:** Biblioteca de ícones escolhida pela sua leveza e estética clean, garantindo uma interface intuitiva para o usuário final.

* **Date-fns:** Ferramenta crucial para a manipulação de datas e horários, garantindo que a ordenação cronológica dos agendamentos médicos siga rigorosamente o padrão brasileiro.

* **Git & GitHub:** Utilizados para o controle de versão e hospedagem do código, permitindo o acompanhamento da evolução do projeto através de commits organizados.

* **IA Generativa (Gemini):** Utilizada estrategicamente durante o ciclo de desenvolvimento para revisão de código, refatoração de componentes complexos e auxílio na correção de erros de sintaxe. O uso de IA permitiu acelerar o processo de troubleshooting e garantir que as melhores práticas de Clean Code fossem aplicadas.

## Pontos Altos do Projeto (EXTRAS)

* **Tipagem Estrita:** O código está totalmente coberto por tipos, o que facilita manutenções futuras e evita bugs em produção.

* **Filtros de Performance:** A implementação da busca por nome e status foi feita de forma otimizada, garantindo que o usuário encontre informações rapidamente mesmo com uma lista extensa.

* **Dashboard em Tempo Real:** Criamos um sistema de estatísticas que processa os dados brutos e entrega insights imediatos (como total de consultas e status), demonstrando boa manipulação de arrays e lógica de programação.

* **Interface Adaptável:** O suporte ao modo escuro não é apenas estético, mas demonstra preocupação com a acessibilidade e o conforto visual do profissional de saúde que utiliza o sistema por longas horas.

## Desafios Encontrados

* **O Warning do appointments.json:** Um problema recorrente foi o aviso de alteração de arquivo gerado pelo json-server.

O culpado é o próprio comportamento padrão do json-server. Toda vez que o banco de dados (o arquivo .json) é atualizado via requisição, o servidor reinicia ou dispara um sinal de mudança. Em ambientes de desenvolvimento como o Vite, isso às vezes causa um "refresh" desnecessário ou alertas no console. É uma limitação conhecida da ferramenta de mock, não um erro de lógica da aplicação.

* **Permissões de Script no Windows:** A execução do ambiente foi inicialmente bloqueada pelas políticas do PowerShell (Como citado no **Pré Requisitos (Windows) 2.**), o que exigiu uma configuração manual da ExecutionPolicy para permitir o fluxo de trabalho com o npm.

## Autor
### Mateus Boletta Gonçalves | 2026 | Teste Desesnvolvedor Web Soitic