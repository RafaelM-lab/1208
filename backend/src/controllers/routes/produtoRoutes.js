const express = require("express");

const {
    listarProdutos, cadastrarProdutos
} = require("../controllers/produtoController");


const router = express.Router();

router.get("/", listarProdutos);
router.post("/", cadastrarProdutos);

module.exports = router;