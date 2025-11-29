import axios from 'axios';

const INSTANCE_ID = '3EAF689B87AB8183A9AA16EAB20D013B'; 
const TOKEN = 'SEU_TOKEN_AQUI'; 
const CLIENT_TOKEN = 'SEU_CLIENT_TOKEN_AQUI'; 

const api = axios.create({
    baseURL: `https://api.z-api.io/instances/${INSTANCE_ID}/token/${TOKEN}`,
    headers: { 'Client-Token': CLIENT_TOKEN }
});

export const sendZapiText = async (phone: string, message: string) => {
    try {
       
        const cleanPhone = phone.replace(/\D/g, '5551983338946'); 
        
        await api.post('/send-text', {
            phone: cleanPhone,
            message: message
        });
        console.log(`Mensagem enviada via Z-API para ${cleanPhone}`);
    } catch (error) {
        console.error('Erro ao enviar mensagem Z-API:', error);
    }
};