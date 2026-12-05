const { Pool } = require('pg');

module.exports = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'Quaid-i-Azam University, (campus center)',
  user: 'postgres',
  password: 1234
});
