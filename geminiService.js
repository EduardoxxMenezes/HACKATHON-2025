
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

async function dataAnalisys(data) {
    if (data.length === 0) {
        return 'Nenhum dado encontrado para análise';
    }
    const dataString = JSON.stringify(data, null, 2);
    const prompt = `Analise os dados do banco de dados e faça um texto curto e empático falando sobre o problema do paciente... DADOS: ${dataString}`;

    try {
        console.log('Enviando dados para a IA!');
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (err) {
        console.error('Erro ao conectar com IA: ', err);
        return "ERRO AO PROCESSAR DADOS.";
    }
}

async function chatWithAI(userMessage) {
    try {
        const result = await model.generateContent(`
            Você é um assistente virtual do Hospital Centenário. 
            Responda de forma curta, educada e útil.
            Usuário: ${userMessage}
        `);
        const response = await result.response;
        return response.text();
    } catch (err) {
        console.error('Erro no Chatbot IA:', err);
        return "Desculpe, não consegui processar sua mensagem agora.";
    }
}

module.exports = { dataAnalisys, chatWithAI };