const { users, generateId } = require("../data/users");

function listUsers(req, res) {
    return res.status(200).json(users);
}

function getUserById(req, res) {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);

    if (!user) {
        return res.status(404).json({
            mensagem: "Usuário não encontrado"
        });
    }

    return res.status(200).json(user);
}

function createUser(req, res) {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios"
        });
    }

    const newUser = {
        id: generateId(),
        nome,
        email
    };

    users.push(newUser);

    return res.status(201).json({ data: newUser });
}

function updateUser(req, res) {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);

    if (!user) {
        return res.status(404).json({
            mensagem: "Usuário não encontrado"
        });
    }

    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios"
        });
    }

    user.nome = nome;
    user.email = email;

    return res.status(200).json({ data: user });
}

function deleteUser(req, res) {
    const id = Number(req.params.id);
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            mensagem: "Usuário não encontrado"
        });
    }

    users.splice(userIndex, 1);

    return res.status(204).send();
}

module.exports = {
    listUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
