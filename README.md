# Primeiro Desafio
Este repositório é um desafio de aprendizado para novos desenvolvedores treinarem github, docker e componentes como pgadmin, postgres e n8n

## Serviços Configurados

- **Aplicação Python (Flask)**: Roda na porta 5000
- **PostgreSQL**: Roda na porta 5432
- **pgAdmin**: Roda na porta 8080

## Comandos para executar o container e subir a aplicação e suas dependencias

Após clonar o repositório, você deve verificar se tem o docker e o docker compose instalado, rodando os seguintes comandos:
```bash
docker -v
docker compose version
```

Caso não tenha instalar essas ferramentas primeiramente.

Depois rodar o seguinte comando para subir o container da aplicação:
```bash
docker compose up --build
```

## Instalando as dependências:
```bash
npm install pg
```

## Execute o teste:
```bash
node test-db.js
```


## Acesso aos Serviços

- **Aplicação Python**: http://localhost:5000
- **pgAdmin**: http://localhost:8080
  - Email: admin@example.org
  - Senha: admin

# Exemplos de configuração do PGADMIN
![Nome da Conexão](/.github/nomedoconexao.png)

![Configurações de Conexão](/.github/nomedoconexao.png)

## Configuração do pgAdmin

1. Acesse http://localhost:8080
2. Faça login com as credenciais acima
3. Clique em "Add New Server"
4. Na aba "General", dê um nome ao servidor (ex: "PostgreSQL Local")
5. Na aba "Connection":
   - Host: db
   - Porta: 5432
   - Database: n8n_db
   - Username: postgres
   - Password: password
6. Clique em "Save"

## API da Aplicação Python

A aplicação Flask inclui os seguintes endpoints:

- `GET /`: Mensagem de status da aplicação
- `GET /items`: Lista todos os itens no banco
- `POST /items`: Cria um novo item (envie JSON: `{"name": "Nome", "description": "Descrição"}`)
- `GET /items/<id>`: Busca um item específico por ID

## Parar os Serviços

Para parar todos os containers:
```bash
docker compose down
```

Acessar o PGADMIN e começar os exercícios.
