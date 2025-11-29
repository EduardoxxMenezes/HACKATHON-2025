import "reflect-metadata";
import { DataSource, DataSourceOptions, TreeRepositoryUtils } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

const isProduction = process.env.NODE_ENV === "production";

let dataSourceOptions: DataSourceOptions;

if (isProduction) {
    

    dataSourceOptions = {
        type: "postgres",                      
        url: process.env.DATABASE_URL,          
        ssl: { rejectUnauthorized: false },     
        entities: ["./dist/model/*.js"],      
        migrations: ["./dist/migrations/*.js"], 
        synchronize: false,                     
        logging: false,                        
    };
} else {

    const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

  dataSourceOptions = {
    type: "mysql",
    host: DB_HOST,
    port: Number(DB_PORT),
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    entities: [__dirname + "/../model/*.ts"], 
    migrations: [__dirname + "/../migrations/*.ts"],
    synchronize: false,
    logging: true,
};
}

const AppDataSource = new DataSource(dataSourceOptions);
export default AppDataSource;