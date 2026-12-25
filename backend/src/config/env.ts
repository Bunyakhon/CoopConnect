import 'dotenv/config'

export const config = {
    port: Number(process.env.PORT || 5000),
    database: {
        host: process.env.DB_HOST || 'postgres',
        port: Number(process.env.DB_PORT || 5432),
        database: process.env.DB_NAME || 'coopconnect',
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD
    },
    frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
    nlpUrl: process.env.NLP_SERVICE_BASE_URL || 'http://nlp-service:8000'
}
