import { createConnection } from '../config/db.js';

class ProductRepo {
    async getAllProducts() {
        const connection = await createConnection();
        try {
            const [rows] = await connection.execute(
                'SELECT * FROM products ORDER BY category, product_name'
            );
            return rows;
        } finally {
            await connection.end();
        }
    }

    async getProductById(productId) {
        const connection = await createConnection();
        try {
            const [rows] = await connection.execute(
                'SELECT * FROM products WHERE product_id = ?',
                [productId]
            );
            return rows[0];
        } finally {
            await connection.end();
        }
    }

    async getProductsByCategory(category) {
        const connection = await createConnection();
        try {
            const [rows] = await connection.execute(
                'SELECT * FROM products WHERE category = ? ORDER BY product_name',
                [category]
            );
            return rows;
        } finally {
            await connection.end();
        }
    }

    async createProduct(productData) {
        const connection = await createConnection();
        try {
            const [result] = await connection.execute(
                `INSERT INTO products (product_name, price, category, is_available) 
                 VALUES (?, ?, ?, ?)`,
                [
                    productData.productName,
                    productData.price,
                    productData.category,
                    productData.isAvailable !== undefined ? productData.isAvailable : true
                ]
            );
            return result.insertId;
        } finally {
            await connection.end();
        }
    }

    async updateProduct(productId, productData) {
        const connection = await createConnection();
        try {
            const [result] = await connection.execute(
                `UPDATE products 
                 SET product_name = ?, price = ?, category = ?, is_available = ?
                 WHERE product_id = ?`,
                [
                    productData.productName,
                    productData.price,
                    productData.category,
                    productData.isAvailable,
                    productId
                ]
            );
            return result.affectedRows > 0;
        } finally {
            await connection.end();
        }
    }

    async deleteProduct(productId) {
        const connection = await createConnection();
        try {
            const [result] = await connection.execute(
                'DELETE FROM products WHERE product_id = ?',
                [productId]
            );
            return result.affectedRows > 0;
        } finally {
            await connection.end();
        }
    }



    async getProductsByIds(productIds) {
        if (!productIds.length) return [];
        
        const connection = await createConnection();
        try {
            const placeholders = productIds.map(() => '?').join(',');
            const [rows] = await connection.execute(
                `SELECT * FROM products 
                 WHERE product_id IN (${placeholders}) 
                 ORDER BY product_name`,
                productIds
            );
            return rows;
        } finally {
            await connection.end();
        }
    }

}

export default new ProductRepo();