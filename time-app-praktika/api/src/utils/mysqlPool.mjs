import mysql from 'mysql2';

// MySQL пул
const mysqlPool = mysql.createPool({
  connectionLimit: 100,
  host: 'mysql',
  port: 3306,
  user: 'root',
  password: 'password', // строго "password"
  database: 'time_db',
});

const CREATE_TIMES_TABLE_MYSQL = `
CREATE TABLE IF NOT EXISTS times (
  id INT AUTO_INCREMENT PRIMARY KEY,
  time TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
`;

// Инициализация MySQL
mysqlPool.getConnection((err, connection) => {
  if (err) {
    console.error('MySQL connection error:', err);
    return;
  }
  console.log('Connected to MySQL DB - ID: ' + connection.threadId);
  connection.query(CREATE_TIMES_TABLE_MYSQL, (err) => {
    if (err) {
      console.error('Error creating MySQL table:', err);
    } else {
      console.log('Times table created in MySQL');
    }
  });
  connection.release();
});

export default mysqlPool