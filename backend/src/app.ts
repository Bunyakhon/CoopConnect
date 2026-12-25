import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { config } from './config/env.js'
import { sequelize } from './database/connection.js'

export const app = express()

app.use(helmet())
app.use(cors({
    origin: config.frontendOrigin,
    credentials: true
}))
app.use(express.json())

app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'coopconnect-backend'
    })
})

app.get('/health/db', async (_req, res) => {
    try {
        await sequelize.authenticate()
        res.json({ status: 'ok', database: 'connected' })
    } catch {
        res.status(503).json({
            status: 'error',
            database: 'unavailable'
        })
    }
})

app.get('/health/nlp', async (_req, res) => {
    try {
        const response = await fetch(`${config.nlpUrl}/health`, {
            signal: AbortSignal.timeout(5000)
        })

        res.status(response.ok ? 200 : 503).json({
            status: response.ok ? 'ok' : 'error'
        })
    } catch {
        res.status(503).json({ status: 'error' })
    }
})
