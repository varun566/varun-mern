import { Router } from "express";
const router = Router();

router.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "hayroo-api",
    time: new Date().toISOString()
  });
});

export default router;
