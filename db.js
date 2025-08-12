const mariadb = require('mariadb');

const pool = mariadb.createPool({
    host: 'localhost',
    port:3306,
    user: 'root',
    password: 'root',
    database: 'client_order_system',
    connectionLimit: 10
});

module.exports = pool;

