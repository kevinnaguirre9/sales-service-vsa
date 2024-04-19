require("dotenv").config();

//@todo: a laravel-like database configuration?
module.exports = {
    development: {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_CONNECTION,
        migrationStorage: "sequelize",
        migrationStorageTableName: "migrations",
        seederStorage: "sequelize",
        seederStorageTableName: "seeds",
    },
    test: {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME_TEST,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_CONNECTION,
        migrationStorage: "sequelize",
        migrationStorageTableName: "migrations",
        seederStorage: "sequelize",
        seederStorageTableName: "seeds",
    },
    production: {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_CONNECTION,
        migrationStorage: "sequelize",
        migrationStorageTableName: "migrations",
        seederStorage: "sequelize",
        seederStorageTableName: "seeds",
    }
};