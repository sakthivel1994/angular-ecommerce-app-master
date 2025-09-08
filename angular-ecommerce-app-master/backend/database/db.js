const mysql = require("mysql2");

// const connection = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });
const connection = mysql.createConnection({
  host: 'ec2-13-126-252-78.ap-south-1.compute.amazonaws.com',
  user: 'Developer',
  password: 'Password@123',
  database: 'my_ecom',
});
console.log(connection)
connection.connect((err) => {
  if (err) console.log(err, "test");
  else console.log("MySQL is connected...");
});

module.exports = connection;
