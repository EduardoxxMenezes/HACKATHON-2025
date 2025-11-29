async function carregarPacientes() {
    const lista = document.getElementById("listaMedico");
    lista.innerHTML = "<p>Carregando pacientes triados...</p>";

    try {

        const response = await fetch('http://localhost:5500/api/patients');
        const pacientes = await response.json();

        lista.innerHTML = "";
        
     
        const triados = pacientes.filter(p => p.color && !p.room);

        if (triados.length === 0) {
            lista.innerHTML = "<p>Nenhum paciente aguardando atendimento médico.</p>";
            return;
        }
        

        triados.forEach((p) => {
            const box = document.createElement("div");

            box.className = `paciente ${p.color || ''}`;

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
                
                <strong>Queixa:</strong> ${p.problem || "N/A"} <br>
                <strong>Gravidade:</strong> ${p.color?.toUpperCase()} <br>
                <small>Entrada: ${new Date(p.createdAt).toLocaleString()}</small><br><br>
                
                <label>Sala de atendimento:</label>
                <select id="sala_${p.id}">
                    <option value="">Selecione</option>
                    <option value="Consultório 1">Consultório 1</option>
                    <option value="Consultório 2">Consultório 2</option>
                    <option value="Consultório 3">Consultório 3</option>
                    <option value="Sala de Procedimentos">Sala de procedimentos</option>
                    <option value="Sala de Curativos">Sala de curativos</option>
                </select>

                <button onclick="enviarParaSala(${p.id}, '${p.color}', '${p.createdAt}')">Enviar</button>
            `;

            lista.appendChild(box);
        });

    } catch (error) {
        console.error("Erro:", error);
        lista.innerHTML = "<p style='color:red'>Erro ao carregar lista.</p>";
    }
}

async function enviarParaSala(id, color, createdAt) {
    const select = document.getElementById(`sala_${id}`);
    const salaEscolhida = select.value;

    if (!salaEscolhida) {
        alert("Por favor, selecione uma sala de atendimento!");
        return;
    }


    if (color === 'blue') {
        try {
            const dataCriacao = new Date(createdAt).getTime();
            const dataAtendimento = new Date().getTime();
            
     
            const tempoEsperaMs = dataAtendimento - dataCriacao;

            let temposAzul = JSON.parse(localStorage.getItem('temposEsperaAzul')) || [];
            

            temposAzul.push(tempoEsperaMs);
            localStorage.setItem('temposEsperaAzul', JSON.stringify(temposAzul));

       
            const soma = temposAzul.reduce((acc, curr) => acc + curr, 0);
            const mediaMs = soma / temposAzul.length;
            const mediaMinutos = (mediaMs / 1000 / 60).toFixed(2);
            
            console.log(`Novo tempo registrado: ${(tempoEsperaMs/1000/60).toFixed(2)} min.`);
            console.log(`Média atual para Azul: ${mediaMinutos} minutos.`);

        } catch (err) {
            console.error("Erro ao calcular tempo:", err);
        }
    }
 

    try {
        const btn = select.nextElementSibling;
        btn.innerText = "Chamando...";
        btn.disabled = true;

        const response = await fetch(`http://localhost:5500/api/patients/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                room: salaEscolhida
            })
        });

        if (!response.ok) {
            throw new Error("Erro ao salvar sala.");
        }

        alert(`Paciente chamado para: ${salaEscolhida}`);

        carregarPacientes();

    } catch (error) {
        console.error(error);
        alert("Erro ao processar chamada.");
    }
}

carregarPacientes();