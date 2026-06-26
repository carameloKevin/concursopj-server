import { asyncHandler } from "@src/middlewares/asyncHandler";
import { NextFunction, Request, Response, Router } from "express";
import * as service from "./tipos-expedientes.service";

const MODULO = "tipos-expedientes";
const router = Router();

router.post(
  "/",
  asyncHandler(MODULO, async (req: Request, res: Response) => {
    const params: TipoExpediente = req.body;
    return await service.getByFiltros(params);
  }),
);

router.post(
  "/save",
  asyncHandler(MODULO, async (req: Request, res: Response) => {
    const params: InputTipoExpediente = req.body;
    return await service.save(params);
  }),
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

export default router;
