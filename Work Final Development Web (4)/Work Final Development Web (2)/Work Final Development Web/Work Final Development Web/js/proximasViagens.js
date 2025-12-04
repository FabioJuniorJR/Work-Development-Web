document.addEventListener('DOMContentLoaded', () => {

    const countryInput = document.getElementById('countryInput');
    const addCountryButton = document.getElementById('addCountryButton');
    const countryList = document.getElementById('countryList');
    const placeholder = document.getElementById('placeholder');

    // --- 1. CARREGAR E SALVAR DADOS ---
    
    // Carrega a lista de países do localStorage
    function loadCountries() {
        const storedCountries = localStorage.getItem('wishlistCountries');
        return storedCountries ? JSON.parse(storedCountries) : [];
    }

    // Salva a lista de países no localStorage
    function saveCountries(countries) {
        localStorage.setItem('wishlistCountries', JSON.stringify(countries));
    }

    // --- 2. RENDERIZAR A LISTA ---

    function renderCountryList() {
        let countries = loadCountries();
        countryList.innerHTML = ''; 

        if (countries.length === 0) {
            // Mostra o placeholder se a lista estiver vazia
            countryList.appendChild(placeholder);
            placeholder.style.display = 'block';
            return;
        }

        placeholder.style.display = 'none';

        countries.forEach(countryName => {
            const item = document.createElement('div');
            item.className = 'country-item';
            
            // Adiciona o nome do país e o botão de remover
            item.innerHTML = `
                <span class="country-name"> ${countryName}</span>
                <span class="country-remove" data-name="${countryName}">🗑️</span>
            `;

            // Adiciona o evento de remoção ao ícone
            item.querySelector('.country-remove').addEventListener('click', removeCountry);

            countryList.appendChild(item);
        });
    }

    // --- 3. EVENTOS ---
    
    function addCountry() {
        const countryName = countryInput.value.trim();

        if (countryName) {
            let countries = loadCountries();
            
            // Verifica se o país já existe (evita duplicatas)
            if (!countries.includes(countryName)) {
                countries.push(countryName);
                saveCountries(countries);
                renderCountryList();
                countryInput.value = ''; // Limpa o campo
            } else {
                alert(`O país "${countryName}" já está na sua lista!`);
            }
        }
    }
    
    function removeCountry(event) {
        // Pega o nome do país a ser removido do atributo data-name
        const countryToRemove = event.target.getAttribute('data-name');
        
        if (countryToRemove) {
            let countries = loadCountries();
            
            // Filtra o país a ser removido
            countries = countries.filter(name => name !== countryToRemove);
            
            saveCountries(countries);
            renderCountryList();
        }
    }


    // Listener para o botão de adicionar
    addCountryButton.addEventListener('click', addCountry);

    // Permite adicionar com Enter
    countryInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addCountry();
        }
    });

    // --- INICIALIZAÇÃO ---
    renderCountryList();
});