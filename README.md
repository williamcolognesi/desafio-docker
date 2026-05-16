# Desafio Docker Compose: Aplicação Full-Stack

![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white)

## 📌 Sobre o Projeto

Este repositório contém a solução para um desafio prático de infraestrutura e orquestração de containers. O objetivo principal foi criar uma aplicação composta por três serviços distintos (Frontend, Backend e Banco de Dados) que se comunicam de forma segura através de uma rede interna utilizando o **Docker Compose**.

A arquitetura garante que a aplicação respeite a ordem correta de inicialização, utilizando `healthchecks` para garantir que a API só seja iniciada após o banco de dados estar totalmente configurado e pronto para receber conexões.

## 🏗️ Arquitetura e Tecnologias

O ecossistema é dividido em três serviços principais:

- **Frontend (`/frontend`):** Construído com **Next.js** (App Router, TypeScript). Realiza o consumo da API via client-side e exibe os dados para o usuário.
- **Backend (`/backend`):** Uma API REST simples construída com **Node.js** e **Express**. Exibe um endpoint de status e está preparada para interagir com o banco de dados.
- **Banco de Dados:** Instância de **MySQL** oficial, configurada com volumes para persistência de dados.
- **Orquestração:** **Docker Compose** unindo as aplicações em uma rede `bridge` customizada (`docker-desafio-net`).

## ⚙️ Destaques Técnicos

- **Isolamento de Rede:** Comunicação entre os containers feita através de DNS interno (Service Discovery) fornecido pelo Docker.
- **Ordem de Dependência Rigorosa:** Implementação de `depends_on` com a condição `service_healthy` no backend, forçando a API a aguardar um ping bem-sucedido no MySQL antes de subir.
- **Otimização de Build:** Utilização de arquivos `.dockerignore` e builds em camadas (`WORKDIR`, cópia de `package.json` antes do código fonte) para otimizar o uso do cache do Docker.
- **Variáveis de Ambiente:** Separação de credenciais e URLs de conexão para facilitar a manutenção e segurança.

## 🚀 Como Executar

### Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) instalado.
- [Docker Compose](https://docs.docker.com/compose/install/) instalado.

### Passo a Passo

1.  **Clone o repositório:**

    ```bash
    git clone [https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git)
    cd NOME_DO_REPOSITORIO
    ```

2.  **Suba os containers:**
    Execute o comando abaixo na raiz do projeto para realizar o build das imagens e subir a orquestração em segundo plano.

    ```bash
    docker compose up --build -d
    ```

3.  **Acesse a aplicação:**
    - **Frontend:** Abra o navegador em [http://localhost:3001](http://localhost:3001)
    - **Backend (API):** Acesse [http://localhost:3000/api/status](http://localhost:3000/api/status)

4.  **Para derrubar a aplicação:**
    ```bash
    docker compose down
    ```

## 📂 Estrutura de Diretórios

```text
/
├── backend/
│   ├── index.js
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/
│   ├── app/
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
└── README.md
```
