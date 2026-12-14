const { DATABASE_USERNAME, DATABASE_PASSWORD, DATABASE_NAME, DATABASE_HOSTNAME } = process.env;

//dev and test use a local PostgreSQL unless the variables say otherwise:
//the test suite drops and recreates its table, so it must never default to a remote database
const local = {
  username: DATABASE_USERNAME || 'postgres',
  password: DATABASE_PASSWORD || 'postgres',
  database: DATABASE_NAME || 'dna',
  host: DATABASE_HOSTNAME || 'localhost',
  dialect: 'postgres',
  logging: true
};

module.exports = {
  test: local,
  dev: local,
  production: {
    username: DATABASE_USERNAME,
    password: DATABASE_PASSWORD,
    database: DATABASE_NAME,
    host: DATABASE_HOSTNAME,
    dialect: 'postgres',
    logging: false
  }
};
