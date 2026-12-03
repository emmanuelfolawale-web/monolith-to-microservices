const { Pool } = require('pg');

// No pooling limits, no transaction isolation, no write guard — deliberate Phase 0 gap
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'pass',
  database: process.env.DB_NAME || 'ecommerce',
});

async function getOrder(id) {
  const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
  return result.rows[0];
}

async function updateOrderStatus(id, status) {
  // No check for concurrent writes from the monolith - direct overwrite
  const result = await pool.query(
    'UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
    [status, id]
  );
  return result.rows[0];
}

module.exports = { getOrder, updateOrderStatus };

async function updateOrderStatus(id, status) {
  constclient = awaitpool.connect();
  try{
    await client.query('BEGIN');
    const current = await client.query(
      'SELECT status FROM orders WHERE id = $1 FOR UPDATE',
      [id]
    );
    if (current.rows.length === 0) {
      throw new Error('Order not found');
    }
    constresult = await client.query(
      'UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status,id]
    );
    await client.query('COMMIT');
    returnresult.rows[0];
  } catch(err) {
    await client.query('ROLLBACK');
    throw err;
  } finally{
    client.release();
  }
}
