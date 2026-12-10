import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Task = sequelize.define('Task', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: { type: DataTypes.UUID, allowNull: false },
  title: { type: DataTypes.STRING(100), allowNull: false },
  description: { type: DataTypes.TEXT },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'todo',
    validate: { isIn: [['todo', 'in_progress', 'done']] },
  },
}, { tableName: 'tasks', underscored: true });