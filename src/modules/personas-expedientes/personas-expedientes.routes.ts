import { asyncHandler } from "@src/middlewares/asyncHandler";
import { NextFunction, Request, Response, Router } from "express";
import * as service from "./personas-expedientes.service";
const router = Router();

const MODULO = "personas-expedientes";

router.post(
  "/",
  asyncHandler(MODULO, async (req: Request, res: Response) => {
    const params: FiltrosPersonaExpediente = req.body;
    return await service.getByFiltros(params);
  }),
);

router.post(
  "/save",
  asyncHandler(
    MODULO,
    async (req: Request, res: Response, next: NextFunction) => {
      const params: InputPersonaExpediente = req.body;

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
