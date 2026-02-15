import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { addTodos, deleteTodo, getTodos, updateTodo } from "../controllers/todos.controller.js";

const router = express.Router();

router.post('/add',authenticate,addTodos);
router.get('/',authenticate,getTodos);
router.put('/update/:id',authenticate,updateTodo);
router.delete('/delete/:id',authenticate,deleteTodo);

export default router;