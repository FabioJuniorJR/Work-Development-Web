// Validação simples de login
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault()

  const email = document.getElementById("email").value
  const password = document.getElementById("senha").value
  const messageDiv = document.getElementById("message")

  // Limpar mensagem anterior
  messageDiv.className = "message"
  messageDiv.textContent = ""

  // Validar se os campos foram preenchidos
  if (!email || !password) {
    showMessage("Por favor, preencha todos os campos.", "error")
    return
  }

  // Exibir no console os valores digitados
  console.log("Email digitado:", email)
  console.log("Senha digitada:", password)

  // Simular login bem-sucedido
  showMessage("Login realizado com sucesso! Redirecionando...", "success")

  // Limpar formulário
  document.getElementById("loginForm").reset()
})

function showMessage(text, type) {
  const messageDiv = document.getElementById("message")
  messageDiv.textContent = text
  messageDiv.className = `message ${type}`
}
function redirecionar() {
  // O objeto 'window.location.href' é usado para mudar o URL da página
  window.location.href = "dashboard.html";
}

// LÓGICA DE MOSTRAR/ESCONDER SENHA (ADICIONADA AQUI)
document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('senha');
  const toggleButton = document.getElementById('togglePassword');

  if (passwordInput && toggleButton) {
    toggleButton.addEventListener('click', function (e) {
      // Alterna o tipo do input (password <-> text)
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);

      // Alterna o ícone visualmente
      if (type === 'text') {
        toggleButton.textContent = '🙈'; // Olho fechado (indicando que a senha está visível)
      } else {
        toggleButton.textContent = '👁️'; // Olho aberto (indicando que a senha está escondida)
      }
    });
  }
});


//JS do DataTable
function toggleDetails(rowId) {
  // Constrói o ID da linha de detalhes (ex: "details-1")
  const detailsRow = document.getElementById(`details-${rowId}`);

  // Pega a linha principal que foi clicada
  const mainRow = document.querySelector(`.data-table tbody tr[onclick="toggleDetails(${rowId})"]`);

  // Verifica se a linha de detalhes está visível (display: table-row ou "")
  if (detailsRow.style.display === 'table-row') {
    // Se estiver visível, esconde
    detailsRow.style.display = 'none';
    mainRow.style.backgroundColor = ''; // Remove cor de fundo ao fechar
  } else {
    // Se estiver oculta, mostra
    detailsRow.style.display = 'table-row';
    mainRow.style.backgroundColor = '#e0f7fa'; // Adiciona cor de fundo na linha principal ao abrir
  }
}