/*
  Arquivo dedicado às funções JavaScript.
  Organização visual de comportamento e estado da aplicação.
*/

// Seleção de elementos do DOM
const btnMoreDetails = document.getElementById('btnMoreDetails');
const moreDetailsContent = document.getElementById('moreDetailsContent');
const themeToggle = document.getElementById('themeToggle');

/**
 * Funcionalidade 1: Exibição de conteúdo dinâmico
 * O clique no botão altera a visibilidade do bloco de texto e atualiza sua legenda.
 */
btnMoreDetails.addEventListener('click', () => {
    // Acessa o estilo computado do elemento para saber se ele está oculto (vazio ou none)
    const isHidden = window.getComputedStyle(moreDetailsContent).display === 'none';

    if (isHidden) {
        // Altera o estilo diretamente pelo DOM apenas para fins de exibição
        moreDetailsContent.style.display = 'block';
        btnMoreDetails.textContent = 'Ocultar detalhes';
    } else {
        moreDetailsContent.style.display = 'none';
        btnMoreDetails.textContent = 'Ver mais detalhes';
    }
});

/**
 * Funcionalidade 2: Alternância de Tema Visual (Dark e Light Mode)
 * Este comportamento explora classes no elemento 'body', utilizando transições no CSS.
 */
themeToggle.addEventListener('click', () => {
    // A funcão toggle adiciona a classe se ela não existir e remove caso já exista
    document.body.classList.toggle('dark-theme');
    
    // Atualiza o texto do botão de forma descritiva
    const isDarkThemeActive = document.body.classList.contains('dark-theme');
    
    if (isDarkThemeActive) {
        themeToggle.textContent = 'Tema Claro';
    } else {
        themeToggle.textContent = 'Tema Escuro';
    }
});
