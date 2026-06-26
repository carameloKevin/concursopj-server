import { Router } from "express";

import ciudadRouter from "./ciudades/ciudad.routes";
import fueroRouter from "./fueros/fuero.routes";
import tipoExpedienteRouter from "./tipos-expedientes/tipos-expedientes.routes";
import tipoVinculoRouter from "./tipos-vinculos/tipos-vinculos.routes";

const router = Router();
router.use("/ciudades", ciudadRouter);
router.use("/fueros", fueroRouter);
router.use("/tipos-expedientes", tipoExpedienteRouter);
router.use("/tipos-vinculos", tipoVinculoRouter);

module.exports = router;
