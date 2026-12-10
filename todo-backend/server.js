import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { sequelize } from './db.js';
import './models/index.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
const PORT = 3000


const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

app.use(express.json({limit:'10kb'}))

app.get('/health', (req,res)=>{
    console.log(`Health endpoint. `)
    res.json({status:'Healthy'})
})

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => console.log(`Server on ${PORT}`));
  } catch (err) {
    console.error('Failed to start:', err);
    process.exit(1);
  }
}
start();