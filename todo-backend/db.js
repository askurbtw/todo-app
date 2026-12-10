import { Sequelize } from 'sequelize';

const getDBURL = ()=>{
        const url = process.env.DATABASE_URL;
        if(!url){
            throw new Error(`Error during getting db url`)
        }
        const parsed = new URL(url);
console.log({
  protocol: parsed.protocol,
  hostname: parsed.hostname,
  port: parsed.port,
  pathname: parsed.pathname,
  hasUsername: Boolean(parsed.username),
  hasPassword: Boolean(parsed.password),
});
        return url
    
}

export const sequelize = new Sequelize(getDBURL(), {
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'production' ? false : console.log,
  dialectOptions:
    process.env.DB_SSL === 'false'
      ? {}
      : { ssl: { require: true, rejectUnauthorized: false } },
  pool: { max: 5, idle: 30_000, acquire: 5_000 },
});

sequelize.addHook('afterConnect', () => {
  console.log('DB connection opened');
});

sequelize.addHook('afterDisconnect', () => {
  console.log('DB connection closed');
});