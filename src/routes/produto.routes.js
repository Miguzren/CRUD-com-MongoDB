import { Router } from "express";
import {
    criarProduto
} from "../controllers/produto.controllers.js";

const router = Router();

router.post("/", criarProduto);

export default router;