import makeWASocket from "@whiskeysockets/baileys";
import { useMultiFileAuthState } from "@whiskeysockets/baileys";
import qrcode from "qrcode-terminal";
import pino from "pino";

const logger = pino({ level: "warn" });

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState("./auth_info");
    const sock = makeWASocket({ logger, auth: state });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", (update) => {
        const connection = update.connection || "undefined";
        console.log("Estado:", connection);
        if (update.qr) qrcode.generate(update.qr, { small: true });
        if (connection === "close") {
            console.log("Reconectando...");
            startBot();
        }
    });

    sock.ev.on("messages.upsert", async ({ messages }) => {
        const msg = messages[0];
        if (!msg.message || msg.key.fromMe) return;

        const from = msg.key.remoteJid;
        const text = msg.message.conversation || msg.message?.extendedTextMessage?.text || "";
        const t = text.trim().toLowerCase();
        const send = (txt) => sock.sendMessage(from, { text: txt });

        if (["oi", "Oi", "ola", "Ola", "olá", "Olá", "Menu", "menu"].includes(t)) {
            return send(`
Olá, Ana! Aqui é a Enfermeira Clara, do Hospital Centenário.
Sua classificação é Amarela – Urgente, e estamos acompanhando seu caso.

O tempo estimado de atendimento é de até 60 minutos.
Qualquer mudança no seu quadro, chame a equipe. Estamos aqui por você. 💙
            `);
        }
    });

    console.log("Bot iniciado! Escaneie o QR quando aparecer.");
}

startBot();