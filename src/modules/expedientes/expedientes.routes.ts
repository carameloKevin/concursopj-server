import { asyncHandler } from "@src/middlewares/asyncHandler";
import { NextFunction, Request, Response, Router } from "express";
import * as service from "./expedientes.service";
const router = Router();

const MODULO = "expedientes";

router.post(
  "/",
  asyncHandler(MODULO, async (req: Request, res: Response) => {
    const params: FiltrosExpediente = req.body;
    return await service.getByFiltros(params);
  }),
);

router.post(
  "/estadisticas",
  asyncHandler(MODULO, async (req: Request, res: Response) => {
    return await service.getEstadisticas();
  }),
);

router.post(
  "/save",
  asyncHandler(
    MODULO,
    async (req: Request, res: Response, next: NextFunction) => {
      const params: InputExpediente = req.body;

      try {
        return await service.save(params);
      } catch (error) {
        return next(error);
      }
    },
  ),
);

router.post(
  "/delete",
  asyncHandler(
    MODULO,
    async (req: Request, res: Response, next: NextFunction) => {
      const params: any = req.body;
      return await service.remove(params);
    },
  ),
);

module.exports = router;
