document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('rules-modal');
    const startButton = document.getElementById('start-button');
    const backgroundImage = document.getElementById('background-image');
    const gameContainer = document.getElementById('game-container');
    const pokemonInput = document.getElementById('pokemon-input');
    const inputArrow = document.querySelector('.input-arrow'); // Seleciona a imagem da seta
    
    // Inicia com o modal visível
    modal.classList.add('active');

    // Listener para o botão 'Start'
    startButton.addEventListener('click', () => {
        // Oculta o modal
        modal.classList.remove('active');
        
        // Remove o desfoque do background
        backgroundImage.style.filter = 'none';
        
        // Mostra a tela principal do jogo após um breve delay para a transição do fundo
        setTimeout(() => {
            gameContainer.classList.remove('hidden');
        }, 500); // 500ms é o mesmo tempo da transição do filtro
    });

    // Função de palpite
    const handleGuess = () => {
        const guessedPokemon = pokemonInput.value.trim();
        if (guessedPokemon !== '') {
            console.log(`Chute do Pokémon: ${guessedPokemon}`);
            // Futuramente, aqui você chamaria a lógica do jogo para validar o palpite
        }
    };

    // Listener para a imagem da seta
    inputArrow.addEventListener('click', handleGuess);

    // Listener para a tecla 'Enter' no input
    pokemonInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleGuess();
        }
    });
});