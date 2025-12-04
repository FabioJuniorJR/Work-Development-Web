// Verifica se o localStorage é suportado
if (typeof(Storage) !== "undefined") {
    
    // 1. CARREGAR PREFERÊNCIA AO INICIAR
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // 2. ADICIONAR FUNCIONALIDADE AO BOTÃO
    const toggleButton = document.getElementById('darkModeToggle');
    
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            // Salvar a nova preferência
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

} else {
    console.error('Seu navegador não suporta LocalStorage, o tema escuro não será persistente.');
}