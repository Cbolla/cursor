// Dados do cardápio
const menuData = {
    combinados: [
        {
            id: 1,
            name: "Combinado Sakura",
            description: "12 peças variadas: salmão, atum, peixe branco e camarão",
            price: 45.90,
            emoji: "🍱"
        },
        {
            id: 2,
            name: "Combinado Imperial",
            description: "20 peças premium: salmão grelhado, atum, polvo e ovas",
            price: 68.90,
            emoji: "👑"
        },
        {
            id: 3,
            name: "Combinado Família",
            description: "30 peças mistas para compartilhar",
            price: 89.90,
            emoji: "👨‍👩‍👧‍👦"
        }
    ],
    sashimis: [
        {
            id: 4,
            name: "Sashimi de Salmão",
            description: "8 fatias grossas de salmão fresco",
            price: 32.90,
            emoji: "🐟"
        },
        {
            id: 5,
            name: "Sashimi de Atum",
            description: "8 fatias de atum vermelho premium",
            price: 38.90,
            emoji: "🍣"
        },
        {
            id: 6,
            name: "Sashimi Misto",
            description: "12 fatias variadas: salmão, atum e peixe branco",
            price: 42.90,
            emoji: "🎌"
        }
    ],
    temakis: [
        {
            id: 7,
            name: "Temaki de Salmão",
            description: "Cone de alga com salmão, pepino e cebolinha",
            price: 12.90,
            emoji: "🍙"
        },
        {
            id: 8,
            name: "Temaki de Atum",
            description: "Cone com atum spicy e maionese especial",
            price: 14.90,
            emoji: "🌯"
        },
        {
            id: 9,
            name: "Temaki Philadelphia",
            description: "Salmão, cream cheese e gergelim",
            price: 16.90,
            emoji: "🥢"
        }
    ],
    entradas: [
        {
            id: 10,
            name: "Gyoza",
            description: "5 pastéis fritos de porco com molho especial",
            price: 18.90,
            emoji: "🥟"
        },
        {
            id: 11,
            name: "Sunomono",
            description: "Salada de pepino com vinagre de arroz",
            price: 12.90,
            emoji: "🥒"
        },
        {
            id: 12,
            name: "Edamame",
            description: "Vagem de soja no vapor com sal marinho",
            price: 15.90,
            emoji: "🫘"
        }
    ],
    bebidas: [
        {
            id: 13,
            name: "Sake Tradicional",
            description: "Sake premium servido quente ou gelado",
            price: 25.90,
            emoji: "🍶"
        },
        {
            id: 14,
            name: "Chá Verde",
            description: "Chá verde japonês tradicional",
            price: 8.90,
            emoji: "🍵"
        },
        {
            id: 15,
            name: "Refrigerante",
            description: "Coca-Cola, Sprite ou Fanta",
            price: 6.90,
            emoji: "🥤"
        }
    ],
    sobremesas: [
        {
            id: 16,
            name: "Mochi",
            description: "3 unidades de mochi de morango, chocolate e baunilha",
            price: 16.90,
            emoji: "🍡"
        },
        {
            id: 17,
            name: "Dorayaki",
            description: "Panqueca japonesa recheada com doce de feijão",
            price: 12.90,
            emoji: "🥞"
        },
        {
            id: 18,
            name: "Sorvete de Chá Verde",
            description: "Sorvete cremoso de matcha com cobertura de chocolate",
            price: 14.90,
            emoji: "🍦"
        }
    ]
};

// Estado da aplicação
let currentCategory = 'combinados';
let cart = [];
let orders = JSON.parse(localStorage.getItem('restaurantOrders')) || [];

// Elementos DOM
const clientBtn = document.getElementById('clientBtn');
const kitchenBtn = document.getElementById('kitchenBtn');
const clientArea = document.getElementById('clientArea');
const kitchenArea = document.getElementById('kitchenArea');
const menuItems = document.getElementById('menuItems');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const finishOrder = document.getElementById('finishOrder');
const ordersGrid = document.getElementById('ordersGrid');
const pendingCount = document.getElementById('pendingCount');
const confirmModal = document.getElementById('confirmModal');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

clientBtn.addEventListener('click', () => switchArea('client'));
kitchenBtn.addEventListener('click', () => switchArea('kitchen'));

// Tabs de categorias
document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const category = tab.dataset.category;
        switchCategory(category);
    });
});

cartBtn.addEventListener('click', () => toggleCart());
closeCart.addEventListener('click', () => toggleCart());
finishOrder.addEventListener('click', () => submitOrder());

// Funcões principais
function initializeApp() {
    renderMenuItems();
    updateCartDisplay();
    renderOrders();
    updatePendingCount();
}

function switchArea(area) {
    if (area === 'client') {
        clientArea.style.display = 'block';
        kitchenArea.style.display = 'none';
        clientBtn.classList.add('active');
        kitchenBtn.classList.remove('active');
    } else {
        clientArea.style.display = 'none';
        kitchenArea.style.display = 'block';
        clientBtn.classList.remove('active');
        kitchenBtn.classList.add('active');
        renderOrders();
        updatePendingCount();
    }
}

function switchCategory(category) {
    currentCategory = category;
    
    // Atualizar tabs ativas
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    renderMenuItems();
}

function renderMenuItems() {
    const items = menuData[currentCategory];
    menuItems.innerHTML = '';
    
    items.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'menu-item';
        itemElement.innerHTML = `
            <div class="menu-item-image">
                ${item.emoji}
            </div>
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        Adicionar
                    </button>
                </div>
            </div>
        `;
        menuItems.appendChild(itemElement);
    });
}

function findItemById(id) {
    for (const category in menuData) {
        const item = menuData[category].find(item => item.id === id);
        if (item) return item;
    }
    return null;
}

function addToCart(itemId) {
    const item = findItemById(itemId);
    if (!item) return;
    
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showCartAnimation();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartDisplay();
    }
}

function updateCartDisplay() {
    // Atualizar contador do carrinho
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Atualizar itens do carrinho
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Carrinho vazio</p>';
    } else {
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            `;
            cartItems.appendChild(cartItemElement);
        });
    }
    
    // Atualizar total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2).replace('.', ',');
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
}

function showCartAnimation() {
    cartBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 200);
}

function submitOrder() {
    const tableNumber = document.getElementById('tableNumber').value.trim();
    const observations = document.getElementById('observations').value.trim();
    
    if (!tableNumber) {
        alert('Por favor, informe o número da mesa ou seu nome.');
        return;
    }
    
    if (cart.length === 0) {
        alert('Seu carrinho está vazio.');
        return;
    }
    
    const order = {
        id: Date.now(),
        tableNumber: tableNumber,
        observations: observations,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        timestamp: new Date(),
        status: 'pending'
    };
    
    orders.push(order);
    localStorage.setItem('restaurantOrders', JSON.stringify(orders));
    
    // Limpar carrinho e formulário
    cart = [];
    document.getElementById('tableNumber').value = '';
    document.getElementById('observations').value = '';
    
    updateCartDisplay();
    toggleCart();
    showConfirmModal();
    
    // Atualizar painel da cozinha se estiver visível
    if (kitchenArea.style.display !== 'none') {
        renderOrders();
        updatePendingCount();
    }
}

function showConfirmModal() {
    confirmModal.style.display = 'block';
}

function closeModal() {
    confirmModal.style.display = 'none';
}

function renderOrders() {
    ordersGrid.innerHTML = '';
    
    if (orders.length === 0) {
        ordersGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <h3>Nenhum pedido ainda</h3>
                <p>Os pedidos aparecerão aqui em tempo real</p>
            </div>
        `;
        return;
    }
    
    // Ordenar pedidos: pendentes primeiro, depois por data
    const sortedOrders = orders.sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (a.status !== 'pending' && b.status === 'pending') return 1;
        return new Date(b.timestamp) - new Date(a.timestamp);
    });
    
    sortedOrders.forEach(order => {
        const orderElement = document.createElement('div');
        orderElement.className = `order-card ${order.status}`;
        
        const orderDate = new Date(order.timestamp);
        const timeString = orderDate.toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        orderElement.innerHTML = `
            <div class="order-header">
                <div class="order-info">
                    <h3>Mesa: ${order.tableNumber}</h3>
                    <p>Pedido #${order.id.toString().slice(-4)}</p>
                </div>
                <div class="order-time">
                    ${timeString}
                </div>
            </div>
            
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.quantity}x ${item.name}</span>
                        <span>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                    </div>
                `).join('')}
            </div>
            
            ${order.observations ? `
                <div class="order-observations">
                    <strong>Observações:</strong> ${order.observations}
                </div>
            ` : ''}
            
            <div class="order-total">
                Total: R$ ${order.total.toFixed(2).replace('.', ',')}
            </div>
            
            <div class="order-actions">
                <button class="btn-print" onclick="printOrder(${order.id})">
                    📄 Imprimir
                </button>
                ${order.status === 'pending' ? `
                    <button class="btn-complete" onclick="completeOrder(${order.id})">
                        ✅ Concluir
                    </button>
                ` : `
                    <button class="btn-complete" style="background: #6c757d;" disabled>
                        ✅ Concluído
                    </button>
                `}
            </div>
        `;
        
        ordersGrid.appendChild(orderElement);
    });
}

function completeOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = 'completed';
        localStorage.setItem('restaurantOrders', JSON.stringify(orders));
        renderOrders();
        updatePendingCount();
    }
}

function updatePendingCount() {
    const pending = orders.filter(order => order.status === 'pending').length;
    pendingCount.textContent = pending;
}

function printOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const orderDate = new Date(order.timestamp);
    const dateString = orderDate.toLocaleDateString('pt-BR');
    const timeString = orderDate.toLocaleTimeString('pt-BR');
    
    // Criar área de impressão
    const printContent = `
        <div class="print-area">
            <div class="print-header">
                <h2>🌸 SAKURA SUSHI</h2>
                <p>Comanda de Pedido</p>
            </div>
            
            <div class="print-order-info">
                <p><strong>Mesa/Cliente:</strong> ${order.tableNumber}</p>
                <p><strong>Pedido:</strong> #${order.id.toString().slice(-4)}</p>
                <p><strong>Data:</strong> ${dateString}</p>
                <p><strong>Hora:</strong> ${timeString}</p>
            </div>
            
            <div class="print-items">
                <h3>ITENS:</h3>
                ${order.items.map(item => `
                    <div class="print-item">
                        <span>${item.quantity}x ${item.name}</span>
                        <span>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                    </div>
                `).join('')}
            </div>
            
            ${order.observations ? `
                <div class="print-observations">
                    <h3>OBSERVAÇÕES:</h3>
                    <p>${order.observations}</p>
                </div>
            ` : ''}
            
            <div class="print-total">
                <strong>TOTAL: R$ ${order.total.toFixed(2).replace('.', ',')}</strong>
            </div>
            
            <div style="text-align: center; margin-top: 20px; font-size: 10px;">
                <p>Obrigado pela preferência!</p>
                <p>🌸 Sakura Sushi 🌸</p>
            </div>
        </div>
    `;
    
    // Criar janela de impressão
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Comanda - Mesa ${order.tableNumber}</title>
            <style>
                body { 
                    font-family: 'Courier New', monospace; 
                    margin: 0; 
                    padding: 20px;
                    font-size: 12px;
                    line-height: 1.3;
                }
                .print-header { 
                    text-align: center; 
                    margin-bottom: 15px; 
                    border-bottom: 2px solid #000; 
                    padding-bottom: 5px; 
                }
                .print-header h2 { 
                    margin: 0; 
                    font-size: 16px; 
                }
                .print-order-info { 
                    margin-bottom: 15px; 
                }
                .print-order-info p { 
                    margin: 2px 0; 
                }
                .print-items h3 { 
                    margin: 10px 0 5px 0; 
                    font-size: 14px; 
                }
                .print-item { 
                    display: flex; 
                    justify-content: space-between; 
                    margin-bottom: 2px; 
                }
                .print-observations { 
                    margin: 15px 0; 
                    padding: 10px; 
                    border: 1px solid #000; 
                }
                .print-observations h3 { 
                    margin: 0 0 5px 0; 
                    font-size: 12px; 
                }
                .print-total { 
                    border-top: 2px solid #000; 
                    padding-top: 5px; 
                    text-align: right; 
                    font-size: 14px; 
                    margin-top: 15px; 
                }
                @media print {
                    body { margin: 0; padding: 10px; }
                }
            </style>
        </head>
        <body>
            ${printContent}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    
    // Aguardar o carregamento e imprimir
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// Função para limpar pedidos antigos (opcional)
function clearCompletedOrders() {
    if (confirm('Deseja limpar todos os pedidos concluídos?')) {
        orders = orders.filter(order => order.status === 'pending');
        localStorage.setItem('restaurantOrders', JSON.stringify(orders));
        renderOrders();
        updatePendingCount();
    }
}

// Atualizar automaticamente o painel da cozinha a cada 30 segundos
setInterval(() => {
    if (kitchenArea.style.display !== 'none') {
        const currentOrders = JSON.parse(localStorage.getItem('restaurantOrders')) || [];
        if (currentOrders.length !== orders.length) {
            orders = currentOrders;
            renderOrders();
            updatePendingCount();
        }
    }
}, 30000);

// Fechar modal ao clicar fora dele
window.addEventListener('click', (e) => {
    if (e.target === confirmModal) {
        closeModal();
    }
});

// Atalhos do teclado
document.addEventListener('keydown', (e) => {
    // ESC para fechar carrinho ou modal
    if (e.key === 'Escape') {
        if (confirmModal.style.display === 'block') {
            closeModal();
        } else if (cartSidebar.classList.contains('open')) {
            toggleCart();
        }
    }
    
    // Ctrl+1 para área do cliente, Ctrl+2 para cozinha
    if (e.ctrlKey) {
        if (e.key === '1') {
            e.preventDefault();
            switchArea('client');
        } else if (e.key === '2') {
            e.preventDefault();
            switchArea('kitchen');
        }
    }
});