import express from 'express'
import cors from 'cors'
import "dotenv/config";
import { sequelize } from './db.js';
const PORT = 3000


const app = express()
console.log(sequelize)
app.use(cors())

app.use(express.json({limit:'10kb'}))

app.get('/health', (req,res)=>{
    console.log(`Health endpoint. `)
    res.json({status:'Healthy'})})

app.post('/api/login', (req,res)=>{
    const {email,password} = req.body
    
})


app.listen(PORT, ()=>console.log(`Server is running on ${PORT}`))