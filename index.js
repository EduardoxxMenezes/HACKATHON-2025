const { buscarDadosDoOracle} = require('./oracleService');
const { dataAnalisys} = require('./geminiService');
const { sendMessage} = require('./whatsappService');

async function main(){
    console.log('Iniciando o processo de relatório...');
    try {
      const dadosClientes = await buscarDadosDoOracle();
      const resumoIA = await dataAnalisys(dadosClientes);
      await sendMessage(`Relatório Diário de Clientes \n\n${resumoIA}`);
      console.log('Processo concluído com sucesso!');
    } catch (error) {
      console.error(' Ocorreu um erro catastrófico no fluxo principal:', error);
      await enviarMensagemWhatsApp(' Erro: Não foi possível gerar ou enviar o relatório diário. Verifique os logs.');
    }
  }
  
  main();