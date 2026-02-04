// Banco de dados atualizado conforme PDF ABC 2026
const menuData = [
  // --- Doces e Diversos ---
  { name: "Açaí Grande", price: 11.0, category: "doces", icon: "fa-bowl-food" },
  { name: "Açaí Pequeno", price: 8.0, category: "doces", icon: "fa-bowl-food" },
  { name: "Anéis de Cebola", price: 6.0, category: "doces", icon: "fa-ring" },
  {
    name: "Bala de Algas",
    price: 1.5,
    category: "doces",
    icon: "fa-candy-cane",
  },
  { name: "Bananinha", price: 5.0, category: "doces", icon: "fa-candy-cane" },
  { name: "Barra Nutry", price: 5.5, category: "doces", icon: "fa-chocolate" },
  {
    name: "Batata Ondulada",
    price: 7.0,
    category: "doces",
    icon: "fa-cookie-bite",
  },
  {
    name: "Bolos (Pedaço)",
    price: 8.5,
    category: "doces",
    icon: "fa-cake-candles",
  },
  { name: "Clube Social", price: 4.5, category: "doces", icon: "fa-biscuit" },
  { name: "Cookies", price: 8.0, category: "doces", icon: "fa-cookie" },
  { name: "Frutinho", price: 5.0, category: "doces", icon: "fa-candy-cane" },
  { name: "Gelatina", price: 4.0, category: "doces", icon: "fa-spoon" },
  { name: "Melzinho", price: 3.0, category: "doces", icon: "fa-jar" },
  {
    name: "Ovinhos de Amendoim",
    price: 7.0,
    category: "doces",
    icon: "fa-cookie",
  },
  { name: "Paçoca", price: 1.5, category: "doces", icon: "fa-cookie" },
  {
    name: "Palha Italiana",
    price: 9.5,
    category: "doces",
    icon: "fa-chocolate",
  },
  { name: "Pipoca", price: 5.0, category: "doces", icon: "fa-box-open" },
  { name: "Pé de Moleque", price: 2.0, category: "doces", icon: "fa-cookie" },
  { name: "Polvilho", price: 7.0, category: "doces", icon: "fa-bread-slice" },
  {
    name: "Snack Pizza",
    price: 7.0,
    category: "doces",
    icon: "fa-pizza-slice",
  },
  { name: "Torcida", price: 7.0, category: "doces", icon: "fa-box-open" },

  // --- Salgados ---
  {
    name: "Coxinha de Jaca",
    price: 12.0,
    category: "salgados",
    icon: "fa-carrot",
  },
  {
    name: "Pão de Queijo Peq.",
    price: 3.0,
    category: "salgados",
    icon: "fa-cheese",
  },
  {
    name: "Pão de Queijo Gde.",
    price: 7.0,
    category: "salgados",
    icon: "fa-cheese",
  },
  {
    name: "Salgados Assados",
    price: 11.0,
    category: "salgados",
    icon: "fa-burger",
  },
  {
    name: "Saquinho Pão de Queijo",
    price: 7.5,
    category: "salgados",
    icon: "fa-bag-shopping",
  },

  // --- Bebidas ---
  {
    name: "Água sem gás",
    price: 5.0,
    category: "bebidas",
    icon: "fa-bottle-water",
  },
  {
    name: "Água com gás",
    price: 5.5,
    category: "bebidas",
    icon: "fa-bottle-water",
  },
  {
    name: "Água de Coco",
    price: 5.5,
    category: "bebidas",
    icon: "fa-glass-water",
  },
  {
    name: "Bio Leve (Sabores)",
    price: 8.0,
    category: "bebidas",
    icon: "fa-bottle-droplet",
  },
  {
    name: "Chá de Pêssego",
    price: 8.0,
    category: "bebidas",
    icon: "fa-mug-hot",
  },
  {
    name: "Leite Fermentado",
    price: 4.5,
    category: "bebidas",
    icon: "fa-bottle-droplet",
  },
  {
    name: "Suco Caixa 200ml",
    price: 7.0,
    category: "bebidas",
    icon: "fa-wine-glass",
  },
  {
    name: "Suco Garrafa 180ml",
    price: 7.0,
    category: "bebidas",
    icon: "fa-glass-water",
  },
];

// Selecionar elementos do DOM
const grid = document.getElementById("menu-grid");
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll(".filter-btn");

// Formatar valor para Real (R$)
const formatCurrency = (value) => {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

// Função para renderizar os itens na tela
function renderItems(items) {
  grid.innerHTML = ""; // Limpa o conteúdo atual

  if (items.length === 0) {
    grid.innerHTML =
      '<div style="grid-column: 1/-1; text-align: center; color: #666; padding: 2rem;">Nenhum item encontrado.</div>';
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "menu-item";

    // Define texto de categoria amigável
    let categoryDisplay = item.category;
    if (categoryDisplay === "doces") categoryDisplay = "Doces / Diversos";

    card.innerHTML = `
            <div class="item-icon">
                <i class="fa-solid ${item.icon}"></i>
            </div>
            <div class="item-details">
                <span class="item-name">${item.name}</span>
                <span class="item-category">${categoryDisplay}</span>
            </div>
            <div class="item-price">${formatCurrency(item.price)}</div>
        `;
    grid.appendChild(card);
  });
}

// Inicializar com todos os itens
renderItems(menuData);

// --- Filtros por Categoria ---
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove classe 'active' de todos e adiciona no clicado
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");

    if (category === "all") {
      renderItems(menuData);
    } else {
      const filtered = menuData.filter((item) => item.category === category);
      renderItems(filtered);
    }
  });
});

// --- Busca por Texto ---
searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();

  // Filtra independente da categoria selecionada
  const filtered = menuData.filter((item) =>
    item.name.toLowerCase().includes(term),
  );
  renderItems(filtered);
});
