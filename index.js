document.addEventListener('DOMContentLoaded', () => {
    
    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const mesAtualSpan = document.getElementById('mes-atual');
    const calendarDaysContainer = document.getElementById('calendar-days');
    const inputData = document.getElementById('data-selecionada');

    const hoje = new Date();
    const diaReal = hoje.getDate();
    const mesReal = hoje.getMonth();
    const anoReal = hoje.getFullYear();

    let viewMes = mesReal;
    let viewAno = anoReal;

    function renderCalendar(mes, ano) {
        calendarDaysContainer.innerHTML = '';
        mesAtualSpan.innerText = `${monthNames[mes]} ${ano}`;

        let primeiroDiaDaSemana = new Date(ano, mes, 1).getDay();
        let diasNoMes = new Date(ano, mes + 1, 0).getDate();

        for (let i = 0; i < primeiroDiaDaSemana; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.classList.add('day', 'empty');
            calendarDaysContainer.appendChild(emptyDiv);
        }

        for (let i = 1; i <= diasNoMes; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.classList.add('day');
            dayDiv.innerText = i;
            dayDiv.setAttribute('data-dia', i);

            const dataIterada = new Date(ano, mes, i);
            const isDomingo = dataIterada.getDay() === 0;

            const hojeMeiaNoite = new Date(anoReal, mesReal, diaReal);
            const isPassado = dataIterada < hojeMeiaNoite;

            if (isPassado || isDomingo) {
                dayDiv.classList.add('disabled');
            } else {
                dayDiv.addEventListener('click', function() {
                    document.querySelectorAll('.calendar-days .day').forEach(d => d.classList.remove('selected'));
                    this.classList.add('selected');

                    const diaFormatado = String(i).padStart(2, '0');
                    const mesFormatado = String(mes + 1).padStart(2, '0');
                    inputData.value = `${diaFormatado}/${mesFormatado}/${ano}`;
                });
            }

            // Seleciona o dia de hoje por padrão
            if (i === diaReal && mes === mesReal && ano === anoReal && !isDomingo) {
                dayDiv.classList.add('selected');
                const diaFormatado = String(i).padStart(2, '0');
                const mesFormatado = String(mes + 1).padStart(2, '0');
                inputData.value = `${diaFormatado}/${mesFormatado}/${ano}`;
            }

            calendarDaysContainer.appendChild(dayDiv);
        }
    }

    renderCalendar(viewMes, viewAno);

    document.getElementById('prev-month').addEventListener('click', () => {
        if (viewAno < anoReal || (viewAno === anoReal && viewMes <= mesReal)) {
            return; 
        }
        viewMes--;
        if (viewMes < 0) {
            viewMes = 11;
            viewAno--;
        }
        renderCalendar(viewMes, viewAno);
    });

    document.getElementById('next-month').addEventListener('click', () => {
        viewMes++;
        if (viewMes > 11) {
            viewMes = 0;
            viewAno++;
        }
        renderCalendar(viewMes, viewAno);
    });

    const timeSlots = document.querySelectorAll('.time-slot');
    let horarioSelecionado = null;

    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            timeSlots.forEach(t => t.classList.remove('selected'));
            this.classList.add('selected');
            horarioSelecionado = this.getAttribute('data-time');
        });
    });

    const btnWhatsapp = document.getElementById('btn-whatsapp');

    btnWhatsapp.addEventListener('click', () => {
        const dataFormatada = document.getElementById('data-selecionada').value;
        const barbeiro = document.getElementById('barbeiro').value;
        const servico = document.getElementById('servico').value; 

        if (!horarioSelecionado) {
            alert("Por favor, escolha um horário na lista abaixo.");
            return;
        }

        const mensagem = `Olá! Gostaria de agendar um horário.\n\n` +
                         `*Serviço:* ${servico}\n` +
                         `*Barbeiro:* ${barbeiro}\n` +
                         `*Data:* ${dataFormatada}\n` +
                         `*Horário:* ${horarioSelecionado}\n\n` +
                         `Aguardo confirmação!`;

        let numeroWhatsApp = "";

        if (barbeiro === "Álef Amaral") {
            numeroWhatsApp = "5533999026412";
        } else if (barbeiro === "Patricio Candido") {
            numeroWhatsApp = "5533987581673";
        } else {
            numeroWhatsApp = "5533999026412"; 
        }

        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    });

   // --- LÓGICA DO POP-UP (MODAL) ---
    const modal = document.getElementById('modal-agendamento');
    const btnAbrirModal = document.getElementById('btn-abrir-modal');
    const btnFecharModal = document.querySelector('.fechar-modal');

    if (btnAbrirModal && modal && btnFecharModal) {
        // Ao clicar em "+ Novo horário", abre o pop-up
        btnAbrirModal.addEventListener('click', () => {
            // Limpa tudo antes de abrir
            viewMes = mesReal;
            viewAno = anoReal;
            renderCalendar(viewMes, viewAno);
            document.getElementById('barbeiro').selectedIndex = 0;
            document.getElementById('servico').selectedIndex = 0;
            horarioSelecionado = null;
            timeSlots.forEach(t => t.classList.remove('selected'));

            // Mostra o modal (janelinha)
            modal.style.display = 'flex'; 
        });

        // Clicou no X dourado, fecha o pop-up
        btnFecharModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Se clicar fora da janelinha preta (no fundo escuro), também fecha
        window.addEventListener('click', (evento) => {
            if (evento.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});