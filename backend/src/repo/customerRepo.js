import { createConnection } from "../config/db.js";

class customerRepo{
    async getAllCustomers() {
    const connection = await createConnection();
    try {
        const [rows] = await connection.execute(
            'SELECT * FROM customers ORDER BY first_name, last_name'
        );
        return rows;
    } finally {
        if(connection){
            await connection.end();
        }
    }
}

}

export default new customerRepo();