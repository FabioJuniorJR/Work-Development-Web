document.addEventListener('DOMContentLoaded', () => {

    // --- VARIÁVEIS DE CONFIGURAÇÃO ---
    // Sua chave de API Ninjas (a chave que funcionou no teste)
    const API_KEY = '9jWALI9TG8dLl8eqKh0RYg==7vI94UuIWKFTahsk'; 
    // URL da API GRATUITA de busca por nome
    const COUNTRY_DETAILS_API_URL = 'https://api.api-ninjas.com/v1/country?name=';
    
    // Variável global temporária para armazenar o país buscado antes da confirmação final
    let tempCountryData = null; 

    // --- ELEMENTOS DO DOM ---
    const countryNameInput = document.getElementById('country-name');
    const searchCountryButton = document.getElementById('searchCountryButton');
    const countryDetailsDiv = document.getElementById('country-details');
    const confirmCountryButton = document.getElementById('confirmCountryButton'); 
    const countryConfirmationDiv = document.getElementById('country-confirmation'); 
    const itemInput = document.getElementById('item-input');
    const addItemButton = document.getElementById('addItemButton');
    const bagagemList = document.getElementById('bagagem-list');

    // --- 1. CONFIGURAÇÃO DO CALENDÁRIO (Flatpickr) ---
    // Configuração para português e inicialização
    if (typeof flatpickr !== 'undefined') {
        // Flatpickr não tem um locale 'pt' nativo no CDN padrão, então inicializamos sem
        // mas com o formato brasileiro.
         flatpickr(".js-calendar", {
            dateFormat: "d/m/Y", // Exibe no formato DD/MM/AAAA
            minDate: "today",    // Não permite datas passadas
        });
    }


    // --- 2. GESTÃO DE ITENS DA BAGAGEM (Adicionar/Remover Chips) ---
    function addItem() {
        const itemText = itemInput.value.trim();
        if (itemText) {
            // Cria o chip visual do item
            const itemDiv = document.createElement('div');
            itemDiv.className = 'bagagem-item';
            itemDiv.innerHTML = `
                <span>${itemText}</span>
                <span class="remove-item">×</span>
            `;
            // Adiciona a funcionalidade de remover o item ao clicar no 'x'
            itemDiv.querySelector('.remove-item').addEventListener('click', () => {
                itemDiv.remove();
            });
            bagagemList.appendChild(itemDiv);
            itemInput.value = ''; // Limpa o campo
        }
    }
    addItemButton.addEventListener('click', addItem);
    itemInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addItem();
        }
    });

    // ------------------------------------------------------------------
    // --- 3. FUNÇÕES DE BUSCA DE PAÍS E CONFIRMAÇÃO ---
    // ------------------------------------------------------------------

    // Evento para iniciar a busca
    searchCountryButton.addEventListener('click', () => {
        const name = countryNameInput.value.trim();
        confirmCountryButton.style.display = 'none'; // Esconde botão de confirmação
        if (name.length > 2) {
            fetchCountryDetails(name);
        } else {
             countryDetailsDiv.innerHTML = 'Digite o nome completo ou parcial de um país (mínimo 3 letras).';
        }
    });
    
    // Evento para confirmar a seleção
    confirmCountryButton.addEventListener('click', () => {
        if (tempCountryData) {
            createCountryBadge(tempCountryData.name);
            confirmCountryButton.style.display = 'none';
            countryDetailsDiv.innerHTML = `País confirmado: ${tempCountryData.name}.`;
            countryNameInput.disabled = true; // Impede nova busca até que o país seja removido
        }
    });


    async function fetchCountryDetails(name) {
        countryDetailsDiv.innerHTML = 'Buscando detalhes do país...';

        try {
            const response = await fetch(COUNTRY_DETAILS_API_URL + name, {
                method: 'GET',
                headers: {
                    'X-Api-Key': API_KEY, // Envia a chave
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                // Lança erro para ser capturado no catch
                throw new Error(`Erro de rede ou na API: ${response.status}`);
            }

            const data = await response.json();

            if (!Array.isArray(data) || data.length === 0) {
                countryDetailsDiv.innerHTML = `<span style="color: red; font-weight: bold;">País não encontrado ou nome incorreto.</span>`;
                tempCountryData = null;
            } else {
                const country = data[0]; // Pega o primeiro resultado da lista
                tempCountryData = country; // Armazena temporariamente

                // Formata os detalhes para exibição
                const currencyCode = country.currency ? country.currency.code : 'N/A';
                const details = `
**País:** ${country.name || 'N/A'}
**Capital:** ${country.capital || 'N/A'}
**Moeda:** ${currencyCode}
**População:** ${country.population ? country.population.toLocaleString('pt-BR') : 'N/A'}
                `;
                countryDetailsDiv.innerHTML = details;
                confirmCountryButton.style.display = 'block'; // Mostra o botão para o usuário selecionar
            }
        } catch (error) {
            console.error('Erro na API:', error);
            countryDetailsDiv.innerHTML = `<span style="color: red; font-weight: bold;">Erro de conexão. Tente novamente.</span>`;
            tempCountryData = null;
        }
    }
    
    // Função para criar o badge visual de confirmação do país
    function createCountryBadge(countryName) {
        countryConfirmationDiv.innerHTML = ''; 
        
        const badgeDiv = document.createElement('div');
        badgeDiv.className = 'confirmed-badge';
        badgeDiv.innerHTML = `
            <span>País Selecionado: ${countryName}</span>
            <span class="remove-country">×</span>
        `;
        
        // Adiciona a funcionalidade para remover o badge e reativar a busca
        badgeDiv.querySelector('.remove-country').addEventListener('click', () => {
            badgeDiv.remove();
            countryNameInput.disabled = false; // Reativa o campo de busca
            countryDetailsDiv.innerHTML = 'Digite o nome de um país e clique em "Buscar Detalhes".';
            tempCountryData = null; // Limpa o dado salvo
        });

        countryConfirmationDiv.appendChild(badgeDiv);
    }


    // --- 4. FUNÇÃO DE SUBMISSÃO (Simulação de Salvamento) ---
    document.getElementById('travel-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!tempCountryData) {
            alert('Por favor, busque e confirme um país antes de salvar a viagem.');
            return;
        }
        
        // Simulação de que a viagem foi salva
        alert(`Viagem para o país "${tempCountryData.name}" salva com sucesso!`);
    });
});