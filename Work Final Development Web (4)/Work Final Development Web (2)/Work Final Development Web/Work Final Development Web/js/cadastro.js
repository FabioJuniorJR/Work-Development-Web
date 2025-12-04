// Validação simples de cadastro
document.getElementById("cadastroForm").addEventListener("submit", (e) => {
  e.preventDefault()

  const nome = document.getElementById("nome").value
  const email = document.getElementById("email").value
  const password = document.getElementById("password").value
  const confirmPassword = document.getElementById("confirmPassword").value
  const messageDiv = document.getElementById("message")

  // Limpar mensagem anterior
  messageDiv.className = "message"
  messageDiv.textContent = ""

  // Validar se os campos foram preenchidos
  if (!nome || !email || !password || !confirmPassword) {
    showMessage("Por favor, preencha todos os campos.", "error")
    return
  }

  if (password !== confirmPassword) {
    showMessage("As senhas não coincidem. Tente novamente.", "error")
    return
  }

  // Exibir no console os valores digitados
  console.log("Nome digitado:", nome)
  console.log("Email digitado:", email)
  console.log("Senha digitada:", password)
  console.log("Confirmação de senha:", confirmPassword)

  // Simular cadastro bem-sucedido
  showMessage("Cadastro realizado com sucesso! Redirecionando para login...", "success")

  // Limpar formulário
  document.getElementById("cadastroForm").reset()

  // Redirecionar para login
  setTimeout(() => {
    window.location.href = "login.html"
  }, 2000)
})

function showMessage(text, type) {
  const messageDiv = document.getElementById("message")
  messageDiv.textContent = text
  messageDiv.className = `message ${type}`
}
