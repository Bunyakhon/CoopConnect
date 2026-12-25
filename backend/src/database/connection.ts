import { Sequelize } from 'sequelize'
import { config } from '../config/env.js'

const { database, user, password, host, port } = config.database

export const sequelize = new Sequelize(database, user, password, {
    dialect: 'postgres',
    host,
    port,
    logging: false
})