
const colorMap = {
    'blue': 'azul',
    'green': 'verde',
    'yellow': 'amarelo',
    'orange': 'laranja',
    'red': 'vermelho'
};

async function carregarPainel() {
    try {
  
        const response = await fetch('http://localhost:5500/api/patients');
        const pacientes = await response.json();

        const divAguarda = document.getElementById("aguardando");
        const divAtende = document.getElementById("emAtendimento");


        divAguarda.innerHTML = "";
        divAtende.innerHTML = "";

      
        const aguardando = pacientes.filter(p => p.color && !p.room);


        const emAtendimento = pacientes.filter(p => p.room);


        aguardando.forEach(p => {
            const box = document.createElement("div");

            const cssClass = colorMap[p.color] || 'azul';
            
            box.className = `paciente ${cssClass}`;
            box.innerHTML = `
                <strong>${p.userName}</strong><br>
                <small>Aguardando Chamada</small>
            `;
            divAguarda.appendChild(box);
        });

     
        emAtendimento.forEach(p => {
            const box = document.createElement("div");
            const cssClass = colorMap[p.color] || 'azul';

            box.className = `paciente ${cssClass}`;
  
            box.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${p.userName}</strong><br>
                        <span style="font-size: 0.9em">Dirija-se a:</span>
                    </div>
                    <div style="font-size: 1.5em; font-weight: bold;">
                        ${p.room}
                    </div>
                </div>
            `;
            divAtende.appendChild(box);
        });

    } catch (error) {
        console.error("Erro ao atualizar painel:", error);
    }
}

carregarPainel();