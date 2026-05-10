// Initial Mock Data Structure
const INITIAL_DATA = {
    clients: [],
    products: [
        { id: 1, title: 'The Blueprint', desc: 'Drafting the perfect blouse pattern.', img: 'assets/pattern.png' },
        { id: 2, title: 'The Masterpiece', desc: 'A beautifully finished, custom-tailored blouse.', img: 'assets/blouse.png' }
    ],
    theme: 'default'
};

// State Management
let store = JSON.parse(localStorage.getItem('manoj_store')) || INITIAL_DATA;

function saveStore() {
    localStorage.setItem('manoj_store', JSON.stringify(store));
}

// UI Controllers
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initThemeSelector();
    renderClients();
    renderProducts();
    updateStats();

    // Forms
    document.getElementById('add-job-form').addEventListener('submit', handleAddJob);
    document.getElementById('add-product-form').addEventListener('submit', handleAddProduct);
});

// Tab Navigation
function initTabs() {
    const tabs = document.querySelectorAll('.nav-menu li');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active classes
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Add active class
            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}-tab`).classList.add('active');
        });
    });
}

// Modals
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Clients & Jobs Logic
function handleAddJob(e) {
    e.preventDefault();
    
    const name = document.getElementById('client-name').value;
    const phone = document.getElementById('client-phone').value;
    const desc = document.getElementById('job-desc').value;
    const date = document.getElementById('job-date').value;
    const price = parseInt(document.getElementById('job-price').value);
    
    // Calculate Tokens (10 tokens for 100 Rs -> 1 token per 10 Rs)
    const tokens = Math.floor(price / 10);

    // Check if client exists
    let clientIndex = store.clients.findIndex(c => c.phone === phone);
    
    if (clientIndex === -1) {
        // New Client
        store.clients.push({
            name,
            phone,
            totalPurchase: price,
            totalTokens: tokens,
            jobs: [{ desc, date, price }]
        });
    } else {
        // Existing Client
        store.clients[clientIndex].totalPurchase += price;
        store.clients[clientIndex].totalTokens += tokens;
        store.clients[clientIndex].jobs.push({ desc, date, price });
        // Update name just in case
        store.clients[clientIndex].name = name;
    }

    saveStore();
    renderClients();
    updateStats();
    closeModal('addClientModal');
    e.target.reset();
}

function renderClients() {
    const tbody = document.getElementById('clients-list');
    tbody.innerHTML = '';

    store.clients.forEach(client => {
        const latestJob = client.jobs[client.jobs.length - 1];
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${client.name}</strong></td>
            <td>${client.phone}</td>
            <td>${latestJob.desc}</td>
            <td>${latestJob.date}</td>
            <td>₹${client.totalPurchase}</td>
            <td><strong style="color: var(--primary)">${client.totalTokens} 🪙</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

function updateStats() {
    let totalJobs = 0;
    let totalTokens = 0;

    store.clients.forEach(c => {
        totalJobs += c.jobs.length;
        totalTokens += c.totalTokens;
    });

    document.getElementById('total-clients').textContent = store.clients.length;
    document.getElementById('total-jobs').textContent = totalJobs;
    document.getElementById('total-tokens').textContent = totalTokens;
}

// Products Showcase Logic
function handleAddProduct(e) {
    e.preventDefault();
    
    const title = document.getElementById('product-title').value;
    const desc = document.getElementById('product-desc').value;
    const img = document.getElementById('product-img').value;

    store.products.push({
        id: Date.now(),
        title,
        desc,
        img
    });

    saveStore();
    renderProducts();
    closeModal('addProductModal');
    e.target.reset();
}

function renderProducts() {
    const grid = document.getElementById('admin-products-list');
    grid.innerHTML = '';

    store.products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${p.img}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/250x150?text=No+Image'">
            <div class="product-card-body">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <button class="delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
            </div>
        `;
        grid.appendChild(div);
    });
}

window.deleteProduct = function(id) {
    store.products = store.products.filter(p => p.id !== id);
    saveStore();
    renderProducts();
}

// Theme Logic
function initThemeSelector() {
    const cards = document.querySelectorAll('.theme-card');
    
    // Set initial active
    cards.forEach(c => {
        if(c.dataset.theme === store.theme) c.classList.add('active');
        else c.classList.remove('active');
    });

    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            store.theme = card.dataset.theme;
            saveStore();
            // Alert user
            alert(`Theme changed to ${store.theme}. Open index.html to see changes.`);
        });
    });
}
