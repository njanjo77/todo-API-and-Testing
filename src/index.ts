
import express from 'express';
import { getPool } from './db/config';
import { pool } from 'mssql';
import { CLIENT_RENEG_LIMIT } from 'tls';
import sql from 'mssql'


const app = express()

//config dotenv
import dotenv from 'dotenv'
dotenv.config()
//middleware to parse json body
app.use(express.json())

//simple route to test server

app.get('/', (req, res)=> {
    res.send("Hello, the express server is running")
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port: http://localhost:${port}`)
})

//fetch users with minimal error handling
app.get('/users', (req,res) => {
    getPool().then(pool => {
        return pool.request().query('SELECT * FROM Users')
    }).then(result => {
        console.log("results", result);
        res.json(result.recordset)
    }).catch(err => {
        console.log("SQL error", err);
        res.status(500).send("Server error")
    })
})

//fetch todos with minimal error handling
app.get('/todos', (req,res) => {
    getPool().then(pool => {
        return pool.request().query('SELECT * FROM Todos')
    }).then(result => {
        console.log("results", result);
        res.json(result.recordset)
    }).catch(err => {
        console.log("SQL error", err);
        res.status(500).send("Server error")
    })
})


getPool()
     .then(() => console.log("Database connected successfully"))
     .catch((err: any)=> console.log("Database connection failed", err))