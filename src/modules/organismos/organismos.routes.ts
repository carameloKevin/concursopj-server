import { asyncHandler } from "@src/middlewares/asyncHandler";
import { NextFunction, Request, Response, Router } from "express";
import * as service from "./organismos.service";
const router = Router();

const MODULO = "organismos";

router.post(
  "/",
  asyncHandler(MODULO, async (req: Request, res: Response) => {
    const params: FiltrosOrganismo = req.body;
    return await service.getByFiltros(params);
  }),
);

router.post(
  "/save",
  asyncHandler(
    MODULO,
    async (req: Request, res: Response, next: NextFunction) => {
      const params: InputOrganismo = req.body;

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
