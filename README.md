# API Connect

API REST para gerenciamento de usuários.

## Tecnologias

- Node.js
- Express
- dotenv
- Nodemon

## Instalação e execução

Instale as dependências:

```bash
npm install
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

A API estará disponível em [http://localhost:3000](http://localhost:3000).

## Endpoints

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/usuarios` | Lista todos os usuários |
| GET | `/usuarios/:id` | Busca um usuário pelo ID |
| POST | `/usuarios` | Cadastra um usuário |
| PUT | `/usuarios/:id` | Atualiza um usuário |
| DELETE | `/usuarios/:id` | Exclui um usuário |

## Códigos de resposta

| Código | Significado |
| --- | --- |
| 200 | Requisição realizada com sucesso |
| 201 | Usuário criado com sucesso |
| 204 | Usuário excluído com sucesso, sem conteúdo na resposta |
| 400 | Nome ou e-mail não informado |
| 404 | Usuário não encontrado |

## Exemplos JSON

### Cadastro de usuário

Requisição para `POST /usuarios`:

```json
{
  "nome": "Daniel Santos",
  "email": "daniel@example.com"
}
```

Resposta:

```json
{
  "data": {
    "id": 1,
    "nome": "Daniel Santos",
    "email": "daniel@example.com"
  }
}
```

### Atualização de usuário

Requisição para `PUT /usuarios/1`:

```json
{
  "nome": "Maria Santos",
  "email": "maria.santos@example.com"
}
```

Resposta:

```json
{
  "data": {
    "id": 1,
    "nome": "Maria Santos",
    "email": "maria.santos@example.com"
  }
}
```
