const mapGravidade = {
    'blue': 'Não Urgente',
    'green': 'Pouco Urgente',
    'yellow': 'Urgente',
    'orange': 'Muito Urgente',
    'red': 'Emergência'
};

async function atualizarPainel() {
    try {
        
        const response = await fetch('http://localhost:5500/api/patients');
        const pacientes = await response.json();
        
        
        const lista = pacientes.filter(p => p.color);
        
       
        lista.reverse();
        
        if (lista.length === 0) return;
        
       
        const atual = lista[0];
        
        const nomeAtual = document.getElementById("nomeAtual");
        const statusAtual = document.getElementById("status-Atual");
        
        const statusTexto = atual.room ? atual.room : "Aguardando Atendimento";
        
      
        nomeAtual.innerHTML = `${atual.userName} <span class="status-dot ${atual.color}"></span>`;
        statusAtual.innerText = statusTexto;
        
        
        const tbody = document.getElementById("historico-body");
        tbody.innerHTML = ""; 
        
        const historico = lista.slice(1, 6); 
        
        historico.forEach(p => {
            const tr = document.createElement("tr");
            tr.className = "paciente-linha";
            
            const textoGravidade = mapGravidade[p.color] || '';
            const statusHist = p.room ? p.room : "Triagem";
            
      
            tr.innerHTML = `
                <td class="nome">
                    ${p.userName} 
                    <span class="status-dot ${p.color}"></span>
                    <i style="font-size: 0.6em; color: #666; display:block; margin-top: 4px;">${textoGravidade}</i>
                </td>
                <td class="status">${statusHist}</td>
            `;

            tbody.appendChild(tr);
        });

    } catch (error) {
        console.error("Erro ao atualizar painel:", error);
    }
}

atualizarPainel();

setInterval(atualizarPainel, 5000);