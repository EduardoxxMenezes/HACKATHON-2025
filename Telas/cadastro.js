const form = document.getElementById('form-cadastro');

        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            const submitBtn = form.querySelector('button');
            submitBtn.disabled = true;
            submitBtn.innerText = "Enviando...";

          
            const patientData = {
                userName: document.getElementById('nome').value,
                createdAt: new Date(),
                motherName: document.getElementById('nomeMae').value,
                cpf: document.getElementById('cpf').value,
                bornDate: document.getElementById('date').value,
                telephone: document.getElementById('tel').value,
                nameAcomp: document.getElementById('acomp').value,
                telephoneAcomp: document.getElementById('telAcomp').value            
            };

            try {
                console.log("Enviando paciente:", patientData);
                
                const responsePatient = await fetch('http://localhost:5500/api/patients', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(patientData)
                });

                const resultPatient = await responsePatient.json();

                if (!responsePatient.ok) {
                    throw new Error(resultPatient.message || 'Erro ao cadastrar paciente');
                }

                const patientId = resultPatient.patient.id;
                console.log('Paciente criado com ID:', patientId);

              
                const nomeAcomp = document.getElementById('acomp').value;
                const telAcomp = document.getElementById('telAcomp').value;

                if (nomeAcomp && telAcomp) {
                    const companionData = {
                        name: nomeAcomp,
                        telephone: telAcomp,
                        patientId: patientId
                    };

                    await fetch('http://localhost:5500/api/companions', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(companionData)
                    });
                }

                alert('Cadastro realizado com sucesso!');
                form.reset();

            } catch (error) {
                alert('Erro no cadastro: ' + error.message);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = "Cadastrar";
            }
        });