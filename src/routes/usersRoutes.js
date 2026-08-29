const express = require("express");
const {
    listUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} = require("../controllers/usersController");

const router = express.Router();

router.get("/", listUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
