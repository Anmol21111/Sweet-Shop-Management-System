const db = require('../config/database');

class Sweet {
  static async create({ name, category, price, quantity, description = '' }) {
    const result = await db.query(
      `INSERT INTO sweets (name, category, price, quantity, description) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [name, category, price, quantity, description]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await db.query(
      'SELECT * FROM sweets ORDER BY created_at DESC'
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query(
      'SELECT * FROM sweets WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async search({ name, category, minPrice, maxPrice }) {
    let query = 'SELECT * FROM sweets WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (name) {
      query += ` AND name ILIKE $${paramIndex}`;
      params.push(`%${name}%`);
      paramIndex++;
    }

    if (category) {
      query += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    if (minPrice !== undefined) {
      query += ` AND price >= $${paramIndex}`;
      params.push(minPrice);
      paramIndex++;
    }

    if (maxPrice !== undefined) {
      query += ` AND price <= $${paramIndex}`;
      params.push(maxPrice);
      paramIndex++;
    }

    query += ' ORDER BY created_at DESC';

    const result = await db.query(query, params);
    return result.rows;
  }

  static async update(id, updates) {
    const allowedFields = ['name', 'category', 'price', 'quantity', 'description'];
    const fields = [];
    const values = [];
    let paramIndex = 1;

    for (const [field, value] of Object.entries(updates)) {
      if (allowedFields.includes(field) && value !== undefined) {
        fields.push(`${field} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }

    if (fields.length === 0) {
      throw new Error('No valid fields to update');
    }

    values.push(id);
    const query = `
      UPDATE sweets 
      SET ${fields.join(', ')} 
      WHERE id = $${paramIndex} 
      RETURNING *
    `;

    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    await db.query('DELETE FROM sweets WHERE id = $1', [id]);
    return true;
  }

  static async purchase(id, quantity) {
    const result = await db.query(
      `UPDATE sweets 
       SET quantity = quantity - $1 
       WHERE id = $2 AND quantity >= $1 
       RETURNING *`,
      [quantity, id]
    );
    return result.rows[0];
  }

  static async restock(id, quantity) {
    const result = await db.query(
      `UPDATE sweets 
       SET quantity = quantity + $1 
       WHERE id = $2 
       RETURNING *`,
      [quantity, id]
    );
    return result.rows[0];
  }
}

module.exports = Sweet;