import { Router } from 'express';
import { Task } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  idParamSchema,
  listQuerySchema,
  createTaskSchema,
  updateTaskSchema,
} from '../validators/tasks.js';

const taskRoutes = Router();
taskRoutes.use(auth); 


const findOwnTask = (id, userId) => Task.findOne({ where: { id, userId } });

taskRoutes.get('/', validate(listQuerySchema, 'query'), async (req, res) => {
  const { status } = req.validated.query;
  const tasks = await Task.findAll({
    where: { userId: req.user.id, ...(status && { status }) },
    order: [['createdAt', 'DESC']],
  });
  res.json({ tasks });
});

taskRoutes.get('/:id', validate(idParamSchema, 'params'), async (req, res) => {
  const task = await findOwnTask(req.params.id, req.user.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ task });
});

taskRoutes.post('/', validate(createTaskSchema), async (req, res) => {
  const { title, description, status } = req.body;
  const task = await Task.create({
    userId: req.user.id,
    title,
    description,
    ...(status && { status }),
  });
  res.status(201).json({ task });
});

taskRoutes.patch(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(updateTaskSchema),
  async (req, res) => {
    const task = await findOwnTask(req.params.id, req.user.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await task.update(req.body);
    res.json({ task });
  }
);

taskRoutes.delete('/:id', validate(idParamSchema, 'params'), async (req, res) => {
  const task = await findOwnTask(req.params.id, req.user.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  await task.destroy();
  res.status(204).send();
});

export default taskRoutes;