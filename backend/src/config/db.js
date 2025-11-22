import mysql from 'mysql2/promise';
import fs from 'fs'
import path, { dirname } from 'path'
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
dotenv.config();


const __filename =fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const setupDatabase =  async () => {
    try {
        const sqlPath = path.join(__dirname, '../../database/init.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PW,
            multipleStatements: true 
        });

        
        await connection.query(sql);
        
        console.log('DB Schema executed.');

        await connection.end();
        
    } catch (error) {
        console.error(' Error occured:', error);
        process.exit(1);
    }

}

const createConnection = async () => {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PW || '',
            database: process.env.DB_NAME || 'coffee_db'
        });
        
        console.log('Database connected');
        return connection;
    } catch (error) {
        console.error('Database connection failed:', error.message);
        throw error;
    }
};

export { setupDatabase,createConnection };