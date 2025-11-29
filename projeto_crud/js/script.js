document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistema Academia Wyden Fit - Script JS Carregado.");

    // Seleciona o primeiro formulário da página (assumindo que é o de login)
    const loginForm = document.querySelector('form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            
            // Acessa os campos diretamente usando o atributo 'name' do HTML
            const usuarioInput = loginForm.usuario;
            const senhaInput = loginForm.senha;
            
            let erro = false;

            // 1. LIMPEZA DOS ESTILOS (PARA O CASO DE TENTATIVAS ANTERIORES)
            if (usuarioInput) usuarioInput.style.border = '';
            if (senhaInput) senhaInput.style.border = '';
            
            // 2. VALIDAÇÃO - Se o campo estiver vazio (trim() remove espaços em branco)
            if (!usuarioInput || usuarioInput.value.trim() === '') {
                erro = true;
                if (usuarioInput) usuarioInput.style.border = '2px solid red'; // Destaque com borda
            }

            if (!senhaInput || senhaInput.value.trim() === '') {
                erro = true;
                if (senhaInput) senhaInput.style.border = '2px solid red'; // Destaque com borda
            }
            
            // 3. AÇÃO - Se houver erro, impede o envio e avisa
            if (erro) {
                event.preventDefault(); 
                alert("Por favor, preencha todos os campos (Usuário e Senha)!");
            }
        });
    }
});