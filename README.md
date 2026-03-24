<h1 align="center">
  ✂️ Front-End | Agendamento Clube dos Barbas
</h1>

<p align="center">
  <b>Interface Web Mobile-First com Integração ao WhatsApp</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

## 📌 Sobre o Projeto

Esta é a interface de usuário (Front-End) desenvolvida para o **Clube dos Barbas**. O projeto foi criado com foco total na experiência mobile (Mobile-First), permitindo que os clientes agendem cortes e serviços de forma rápida e intuitiva. 

O grande diferencial é a **integração direta com o WhatsApp**, que captura os dados preenchidos na tela, formata uma mensagem de agendamento e redireciona o cliente automaticamente para o número do barbeiro escolhido.

---

## 📸 Telas da Aplicação

<p align="center">
  <img src="https://github.com/user-attachments/assets/5e35355a-ce7f-46fc-ad7b-0e5452fc7fa7" width="400" alt="Tela Principal e Calendário">
  <img src="https://github.com/user-attachments/assets/b84d5d16-7189-445b-a5ca-eb449962c6f2" width="400" alt="Tela de Seleção e WhatsApp">
</p>

---

## 🚀 Funcionalidades

* **Design Mobile-First:** Layout otimizado para telas de celular, com tema escuro elegante (Dark Mode) e detalhes em dourado.
* **Calendário Inteligente:** * Geração dinâmica dos dias do mês.
  * Bloqueio automático de datas passadas e domingos (dias não úteis).
  * Seleção visual interativa.
* **Catálogo de Serviços:** Menu *dropdown* com lista de cortes, químicas e barbas, exibindo os valores de forma transparente.
* **Seleção de Profissional:** Roteamento inteligente – o sistema identifica o barbeiro selecionado e direciona o agendamento para o telefone correto.
* **Grade de Horários:** Lista com barra de rolagem customizada contendo slots de horários.
* **Integração WhatsApp:** Gera um template de texto com os dados do cliente e usa a API de redirecionamento (`wa.me`).

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído sem o uso de frameworks, garantindo leveza e carregamento rápido:

* **HTML5:** Estruturação semântica da página.
* **CSS3:** Estilização baseada em Flexbox e Grid, responsividade, customização de scrollbars e efeitos de transição.
* **JavaScript (Vanilla):** Lógica complexa de datas (Date Object), manipulação do DOM em tempo real e regras de negócio para roteamento de mensagens.
* **FontAwesome:** Biblioteca de ícones vetoriais.

---

## 🏁 Como Executar o Projeto Localmente

Por ser um projeto puramente Front-End estático, executá-lo é muito simples:

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Alef71/Front-Barbearia-CDB.git](https://github.com/Alef71/Front-Barbearia-CDB.git)
