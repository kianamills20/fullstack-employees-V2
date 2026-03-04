import express from "express";
import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "#db/queries/employees";

const router = express.Router();


router.get("/", async (req, res, next) => {
  try {
    const employees = await getEmployees();
    res.send(employees);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const employee = await getEmployee(req.params.id);
    if (!employee) return res.sendStatus(404);
    res.send(employee);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, birthday, salary } = req.body ?? {};

    if (!req.body) return res.sendStatus(400);
    if (!name || !birthday || salary == null) return res.sendStatus(400);

    const employee = await createEmployee({ name, birthday, salary });
    res.status(201).send(employee);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { name, birthday, salary } = req.body ?? {};
    if (!req.body) return res.sendStatus(400);
    if (!name || !birthday || salary == null) return res.sendStatus(400);

    const employee = await updateEmployee({
      id: req.params.id,
      name,
      birthday,
      salary,
    });
    if (!employee) return res.sendStatus(404);
    res.status(200).send(employee);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
    try{ 
        const employee = await deleteEmployee(req.params.id);
        if(!employee) return res.sendStatus(404);
        res.sendStatus(204);
    }catch(err){
        next(err);
    }
});

export default router;