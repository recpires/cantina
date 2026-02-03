// Dados extraídos da imagem enviada
const menuData = [
    // --- Diversos / Doces ---
    { name: "Açaí Grande", price: 9.50, category: "doces", icon: "fa-bowl-food" },
    { name: "Açaí Pequeno", price: 7.00, category: "doces", icon: "fa-bowl-food" },
    { name: "Amendoim Doce/Salg.", price: 4.00, category: "doces", icon: "fa-cookie" },
    { name: "Bala de Algas", price: 2.00, category: "doces", icon: "fa-candy-cane" },
    { name: "Barra Nutry", price: 5.00, category: "doces", icon: "fa-chocolate" },
    { name: "Belvita", price: 4.50, category: "doces", icon: "fa-cookie-bite" },
    { name: "Bolos (Pedaço)", price: 7.50, category: "doces", icon: "fa-cake-candles" },
    { name: "Cookies", price: 7.00, category: "doces", icon: "fa-cookie" },
    { name: "Clube Social", price: 4.00, category: "doces", icon: "fa-biscuit" }, // Ícone genérico
    { name: "Crocantíssimo", price: 7.00, category: "doces", icon: "fa-bread-slice" },
    { name: "Frutinho", price: 4.50, category: "doces", icon: "fa-candy-cane" },
    { name: "Gelatina", price: 3.50, category: "doces", icon: "fa-spoon" },
    { name: "Max Chocolate", price: 4.00, category: "doces", icon: "fa-chocolate" },
    { name: "Max Goiaba", price: 4.00, category: "doces", icon: "fa-cookie-bite" },
    { name: "Melzinho", price: 2.50, category: "doces", icon: "fa-jar" },
    { name: "Paçoca", price: 1.50, category: "doces", icon: "fa-cookie" },
    { name: "Palha Italiana", price: 8.50, category: "doces", icon: "fa-chocolate" },
    { name: "Pão de Mel", price: 4.00, category: "doces", icon: "fa-bread-slice" },
    { name: "Pipoca", price: 4.50, category: "doces", icon: "fa-box-open" },
    { name: "Pit Stop", price: 7.00, category: "doces", icon: "fa-cookie-bite" },
    { name: "Pé de Moleque", price: 2.00, category: "doces", icon: "fa-cookie" },
    { name: "Polvilho", price: 8.50, category: "doces", icon: "fa-bread-slice" },
    { name: "Torcida", price: 6.00, category: "doces", icon: "fa-box-open" },
    { name: "Bananinha", price: 4.50, category: "doces", icon: "fa-candy-cane" },

    // --- Salgados ---
    { name: "Coxinha de Jaca", price: 11.00, category: "salgados", icon: "fa-carrot" }, // Destaque veg
    { name: "Pão de Queijo Peq.", price: 2.70, category: "salgados", icon: "fa-cheese" },
    { name: "Pão de Queijo Gde.", price: 6.50, category: "salgados", icon: "fa-cheese" },
    { name: "Salgados Assados", price: 10.00, category: "salgados", icon: "fa-burger" },
    { name: "Saquinho Pão de Queijo", price: 6.50, category: "salgados", icon: "fa-bag-shopping" },

    // --- Bebidas ---
    { name: "Água sem gás", price: 4.50, category: "bebidas", icon: "fa-bottle-water" },
    { name: "Água com gás", price: 5.00, category: "bebidas", icon: "fa-bottle-water" },
    { name: "Água de Coco", price: 5.00, category: "bebidas", icon: "fa-glass-water" },
    { name: "Bio Leve (Sabores)", price: 7.00, category: "bebidas", icon: "fa-bottle-droplet" },
    { name: "Chá de Pêssego", price: 7.00, category: "bebidas", icon: "fa-mug-hot" },
    { name: "Chamito / Yakult", price: 4.50, category: "bebidas", icon: "fa-bottle-droplet" },
    { name: "Suco CX 200ml", price: 6.50, category: "bebidas", icon: "fa-wine-glass" }, // Ícone caixa
    { name: "Suco 180ml", price: 7.00, category: "bebidas", icon: "fa-glass-water" },

    // --- Frutas ---
    { name: "Banana", price: 2.00, category: "frutas", icon: "fa-apple-whole" }, // Usando apple como genérico ou banana se tiver no set
    { name: "Maçã", price: 3.00, category: "frutas", icon: "fa-apple-whole" },
    { name: "Pera", price: 4.00, category: "frutas", icon: "fa-apple-whole" }
];

const grid = document.getElementById('menu-grid');
const searchInput = document.getElementById('search-input');
const filterBtns = document.querySelectorAll('.filter-btn');

// Função para formatar moeda
const formatCurrency = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Função Principal: Renderizar Itens
function renderItems(items) {
    grid.innerHTML = ''; // Limpa grid

    if (items.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">Nenhum item encontrado.</p>';
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item';
        // HTML do Cartão
        card.innerHTML = `
            <div class="item-icon">
                <i class="fa-solid ${item.icon}"></i>
            </div>
            <div class="item-details">
                <span class="item-category">${item.category === 'doces' ? 'Doces / Diversos' : item.category}</span>
                <span class="item-name">${item.name}</span>
            </div>
            <div class="item-price">${formatCurrency(item.price)}</div>
        `;
        grid.appendChild(card);
    });
}

// Inicializa com todos os itens
renderItems(menuData);

// --- Lógica de Filtro por Categoria ---
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove classe active de todos
        filterBtns.forEach(b => b.classList.remove('active'));
        // Adiciona ao clicado
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');
        
        if (category === 'all') {
            renderItems(menuData);
        } else {
            const filtered = menuData.filter(item => item.category === category);
            renderItems(filtered);
        }
    });
});

// --- Lógica de Busca (Search) ---
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    
    // Reseta filtros visuais de botão para 'todos' se digitar algo, opcional
    // filterBtns.forEach(b => b.classList.remove('active'));
    // document.querySelector('[data-category="all"]').classList.add('active');

    const filtered = menuData.filter(item => 
        item.name.toLowerCase().includes(term)
    );
    renderItems(filtered);
});