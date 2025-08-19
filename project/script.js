document.addEventListener('DOMContentLoaded', () => {
    // === Funcionalidade de Envio de Mensagens ===
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const messageList = document.getElementById('message-list');

    function addNewMessage() {
        const messageText = messageInput.value.trim();
        if (messageText) {
            const newMessage = document.createElement('div');
            newMessage.classList.add('message');
            newMessage.innerHTML = `
                <div class="message-author">Você</div>
                <div class="message-text">${messageText}</div>
            `;
            messageList.appendChild(newMessage);
            
            messageInput.value = '';
            messageList.scrollTop = messageList.scrollHeight;
        }
    }

    sendButton.addEventListener('click', addNewMessage);
    messageInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addNewMessage();
        }
    });

    // === Funcionalidade de Interatividade dos Botões (Novidade) ===

    // Botões de Servidor
    const serverIcons = document.querySelectorAll('.server-icon');
    serverIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            // Remove a classe 'active' de todos os ícones
            serverIcons.forEach(i => i.classList.remove('active'));
            // Adiciona a classe 'active' ao ícone clicado
            icon.classList.add('active');
            
            // Exemplo de como você poderia usar essa informação:
            console.log(`Servidor clicado: ${icon.textContent.trim()}`);
        });
    });

    // Botões de Canal
    const channelButtons = document.querySelectorAll('.channel');
    channelButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe 'active' de todos os canais
            channelButtons.forEach(b => b.classList.remove('active'));
            // Adiciona a classe 'active' ao canal clicado
            button.classList.add('active');
            
            // Exemplo de como você poderia usar essa informação:
            console.log(`Canal clicado: ${button.textContent.trim()}`);
        });
    });
});