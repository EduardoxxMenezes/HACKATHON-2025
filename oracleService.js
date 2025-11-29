
const oracledb = require('oracledb');
require('dotenv').config();

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectString: process.env.DB_CONNECT_STRING,
};

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

async function buscarDadosDoOracle() {
  let connection;
  try {
    console.log('Conectando ao Oracle DB...');
    connection = await oracledb.getConnection(dbConfig);
    console.log('Conexão bem-sucedida!');

    const result = await connection.execute(
      `SELECT nome, email, ultimo_pedido FROM clientes WHERE status = 'ATIVO'`
    );

    if (result.rows) {
      console.log('Dados encontrados:', result.rows.length);
      return result.rows;
    }
    return [];

  } catch (err) {
    console.error('Erro ao conectar ou buscar dados no Oracle:', err);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
        console.log('Conexão com Oracle fechada.');
      } catch (err) {
        console.error('Erro ao fechar conexão:', err);
      }
    }
  }
}

module.exports = { buscarDadosDoOracle };