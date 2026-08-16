// Aguarda a página carregar completamente
document.addEventListener('DOMContentLoaded', function () {

  // Pega o formulário pelo ID
  const form = document.getElementById('loginForm');

  // Controle de tentativas
  let tentativas = 0;
  const maxTentativas = 5;

  // Credenciais válidas (simulação)
  const emailCorreto = 'admin@portfolio.com';
  const senhaCorreta = 'ti2024';

  // Escuta o evento de envio do formulário
  form.addEventListener('submit', function (event) {

    // Impede o comportamento padrão (recarregar a página)
    event.preventDefault();

    // Bloqueia se já atingiu o limite de tentativas
    if (tentativas >= maxTentativas) {
      mostrarMensagem('Muitas tentativas. Tente novamente mais tarde.', 'erro');
      return;
    }

    // Pega os valores digitados
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    // Validação: campos vazios
    if (email === '' || senha === '') {
      mostrarMensagem('Preencha todos os campos.', 'erro');
      return;
    }

    // Validação: formato do e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      mostrarMensagem('Digite um e-mail válido.', 'erro');
      return;
    }

    // Validação: senha muito curta
    if (senha.length < 6) {
      mostrarMensagem('A senha deve ter no mínimo 6 caracteres.', 'erro');
      return;
    }

    // Verifica as credenciais
    if (email === emailCorreto && senha === senhaCorreta) {
      tentativas = 0;
      mostrarMensagem('Acesso realizado com sucesso!', 'sucesso');
    } else {
      tentativas++;
      const restantes = maxTentativas - tentativas;
      mostrarMensagem(
        restantes > 0
          ? `Credenciais inválidas. ${restantes} tentativa(s) restante(s).`
          : 'Muitas tentativas. Tente novamente mais tarde.',
        'erro'
      );
    }

  });

  // SVG olho aberto
  const olhoAberto = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>`;

  // SVG olho com traço
  const olhoFechado = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>`;

  // Toggle mostrar/ocultar senha
  const toggleSenha = document.getElementById('toggleSenha');
  const inputSenha = document.getElementById('senha');

  toggleSenha.addEventListener('click', function () {
    const visivel = inputSenha.type === 'text';
    inputSenha.type = visivel ? 'password' : 'text';
    toggleSenha.innerHTML = visivel ? olhoAberto : olhoFechado;
    toggleSenha.setAttribute('aria-label', visivel ? 'Mostrar senha' : 'Ocultar senha');
  });

  // Função que exibe a mensagem na tela
  function mostrarMensagem(texto, tipo) {

    // Remove mensagem anterior se existir
    const anterior = document.querySelector('.mensagem');
    if (anterior) anterior.remove();

    // Cria o elemento de mensagem
    const mensagem = document.createElement('p');
    mensagem.classList.add('mensagem');
    mensagem.textContent = texto;

    // Define a cor conforme o tipo
    mensagem.style.color = tipo === 'erro' ? '#f87171' : '#4ade80';
    mensagem.style.fontSize = '13px';
    mensagem.style.marginTop = '16px';
    mensagem.style.textAlign = 'center';

    // Insere a mensagem no login-box
    document.querySelector('.login-box').appendChild(mensagem);
  }

});