
const classificacaoMap = {
    "Azul": { color: "blue", time: 240 },
    "Verde": { color: "green", time: 120 },
    "Amarelo": { color: "yellow", time: 60 },
    "Laranja": { color: "orange", time: 10 },
    "Vermelho": { color: "red", time: 0 }
};

async function carregarPacientes() {
    const div = document.getElementById("listaPacientes");
    div.innerHTML = "<p>Carregando pacientes...</p>";

    try {
     
        const response = await fetch('http://localhost:5500/api/patients');
        const pacientes = await response.json();

        div.innerHTML = "";

        const pendentes = pacientes.filter(p => !p.color);

        if (pendentes.length === 0) {
            div.innerHTML = "<p>Nenhum paciente aguardando triagem.</p>";
            return;
        }

        pendentes.forEach((p) => {
            const box = document.createElement("div");
            box.className = "paciente";

            const nomeAcomp = (p.companions && p.companions.length > 0) 
                ? p.companions[0].name 
                : "Não informado";
               
             const telAcomp = (p.companions && p.companions.length > 0)
                ? p.companions[0].telephone
                : "Não informado";


                box.innerHTML = `
                <strong>Nome:</strong> ${p.userName} <br>
                <strong>Nascimento:</strong> ${p.bornDate} <br>
                <strong>Mãe:</strong> ${p.motherName} <br>
                <strong>Telefone:</strong> ${p.telephone} <br>
                
                <strong>Acompanhante:</strong> ${nomeAcomp} <br>
                <strong>Telefone(Acompanhante):</strong> ${telAcomp} <br>
            
                
                <label>Selecionar gravidade:</label>
                <select id="grav_${p.id}">
                    <option value="">Selecione</option>
                    <option class="azul" value="Azul">Azul: Não urgente (4h)</option>
                    <option class="verde" value="Verde">Verde: Pouco urgente (2h)</option>
                    <option class="amarelo" value="Amarelo">Amarelo: Urgente (1h)</option>
                    <option class="laranja" value="Laranja">Laranja: Muito urgente (10min)</option>
                    <option class="vermelho" value="Vermelho">Vermelho: Emergência (Imediato)</option>
                </select>

                <button onclick="definir(${p.id})">Confirmar Triagem</button>
            `;

            div.appendChild(box);
        });

    } catch (error) {
        console.error("Erro ao buscar pacientes:", error);
        div.innerHTML = "<p style='color:red'>Erro ao conectar com o sistema.</p>";
    }
}

async function definir(id) {
    const select = document.getElementById(`grav_${id}`);
    const gravidadeSelecionada = select.value;

    if (!gravidadeSelecionada) {
        alert("Por favor, selecione uma gravidade!");
        return;
    }

    const dadosTriagem = classificacaoMap[gravidadeSelecionada];

    try {
        const btn = select.nextElementSibling;
        btn.innerText = "Salvando...";
        btn.disabled = true;

        const response = await fetch(`http://localhost:5500/api/patients/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                color: dadosTriagem.color,      
                waitingTime: dadosTriagem.time   
            })
        });

        if (!response.ok) {
            throw new Error("Falha ao salvar triagem");
        }

        alert(`Paciente classificado como ${gravidadeSelecionada}!`);
        
        carregarPacientes();

    } catch (error) {
        console.error(error);
        alert("Erro ao realizar triagem.");
    }
}

carregarPacientes();