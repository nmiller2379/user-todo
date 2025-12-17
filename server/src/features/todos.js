import { Router } from "express";
import passport from "../passport.js";
import Todo from "../models/Todo.js";

const router = Router();

router.post(
  "/todos",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const todo = await Todo.create({
        title: req.body.title,
        owner: req.user._id,
      });
      res.status(201).json({
        message: "Todo created",
        todo,
      });
    } catch (err) {
      console.log(err);
      res.status(400).json({
        message: "Todo creation failed",
        error: err.message,
      });
    }
  }
);

router.get(
  "/todos",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const todos = await Todo.find({ owner: req.user._id });
      res.status(200).json({
        message: "Todos retrieved",
        todos,
      });
    } catch (err) {
      console.log(err);
      res.status(400).json({
        message: "Failed to retrieve todos",
        error: err.message,
      });
    }
  }
);

export default router;
