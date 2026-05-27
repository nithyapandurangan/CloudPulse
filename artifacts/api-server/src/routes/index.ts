import { Router, type IRouter } from "express";
import healthRouter from "./health";
import anomaliesRouter from "./anomalies";
import telemetryRouter from "./telemetry";
import costsRouter from "./costs";
import carbonRouter from "./carbon";
import remediationRouter from "./remediation";
import auditRouter from "./audit";
import rcaRouter from "./rca";

const router: IRouter = Router();

router.use(healthRouter);
router.use(anomaliesRouter);
router.use(telemetryRouter);
router.use(costsRouter);
router.use(carbonRouter);
router.use(remediationRouter);
router.use(auditRouter);
router.use(rcaRouter);

export default router;
