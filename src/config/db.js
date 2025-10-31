const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'db202245051', // TODO: Change to your database username
  password: 'rootroot', // TODO: Change to your database password
  database: 'db202245051'
});

connection.connect(error => {
  if (error) throw error;
  console.log("Successfully connected to the database.");
});

module.exports = connection;
