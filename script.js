let cart = [];
let currentStall = '';
let currentUser = null;
let orderHistory = [];
let favorites = [];

const menus = {
    bunkyard: [
        { name: 'Chicken Biryani (Full)', price: 150.00, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=200&fit=crop&auto=format', description: 'Aromatic basmati rice cooked with tender chicken, saffron, and authentic spices.' },
        { name: 'Paneer Tikka Masala', price: 140.00, image: 'https://www.aline-made.com/wp-content/uploads/2023/05/Paneer-Tikka-Masala-5.jpg', description: 'Creamy tomato-based curry with grilled paneer cubes and aromatic spices.' },
        { name: 'Butter Chicken with Naan', price: 180.00, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop&auto=format', description: 'Rich and creamy tomato-based curry with tender chicken pieces.' },
        { name: 'Tandoori Roti', price: 25.00, image: 'https://www.cookwithmanali.com/wp-content/uploads/2021/07/Tandoori-Roti-676x1024.jpg', description: 'Traditional Indian flatbread cooked in a clay oven.' },
        { name: 'Dal Makhani', price: 120.00, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop&auto=format', description: 'Slow-cooked black lentils in a creamy tomato sauce.' },
        { name: 'Chana Masala', price: 100.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop&auto=format', description: 'Spicy chickpea curry with tomatoes and aromatic spices.' },
        { name: 'Aloo Gobi', price: 90.00, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop&auto=format', description: 'Cauliflower and potato curry with traditional spices.' },
        { name: 'Rajma Chawal', price: 110.00, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300&h=200&fit=crop&auto=format', description: 'Kidney beans in a spicy curry served with steamed rice.' },
        { name: 'Kadai Paneer', price: 130.00, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop&auto=format', description: 'Paneer cooked with bell peppers in a spicy tomato-based sauce.' },
        { name: 'Malai Kofta', price: 160.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop&auto=format', description: 'Soft paneer dumplings in a rich creamy sauce.' }
    ],
    nescafeMRIS: [
        { name: 'Americano', price: 50.00, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=200&fit=crop&auto=format', description: 'Espresso diluted with hot water for a smooth, rich coffee experience.' },
        { name: 'Cappuccino', price: 70.00, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=200&fit=crop&auto=format', description: 'Espresso with steamed milk and a thick layer of milk foam.' },
        { name: 'Caramel Macchiato', price: 85.00, image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=300&h=200&fit=crop&auto=format', description: 'Vanilla syrup, espresso, and steamed milk topped with caramel.' },
        { name: 'Hot Chocolate', price: 65.00, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=200&fit=crop&auto=format', description: 'Rich chocolate drink made with cocoa powder and steamed milk.' },
        { name: 'Green Tea Latte', price: 75.00, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=200&fit=crop&auto=format', description: 'Matcha green tea blended with steamed milk and sweetener.' },
        { name: 'Mocha Latte', price: 80.00, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&auto=format', description: 'Espresso with chocolate syrup and steamed milk.' },
        { name: 'White Chocolate Mocha', price: 85.00, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop&auto=format', description: 'White chocolate and espresso with steamed milk.' },
        { name: 'Iced Coffee', price: 60.00, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300&h=200&fit=crop&auto=format', description: 'Chilled coffee served over ice with your choice of milk.' },
        { name: 'Frappuccino', price: 90.00, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop&auto=format', description: 'Blended coffee beverage with ice and various flavorings.' },
        { name: 'Espresso Con Panna', price: 65.00, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=200&fit=crop&auto=format', description: 'Double espresso topped with whipped cream.' }
    ],
    nescafeDental: [
        { name: 'Espresso Shot', price: 40.00, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=200&fit=crop&auto=format', description: 'A concentrated shot of pure coffee essence.' },
        { name: 'Cappuccino', price: 60.00, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=200&fit=crop&auto=format', description: 'Perfect balance of espresso, steamed milk, and foam.' },
        { name: 'Vanilla Latte', price: 70.00, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop&auto=format', description: 'Smooth espresso with vanilla syrup and steamed milk.' },
        { name: 'Iced Mocha', price: 80.00, image: 'https://wholefully.com/wp-content/uploads/2021/06/homemade-iced-mocha-coffee-735x1103.jpg', description: 'Chocolate and espresso blended with ice and milk.' },
        { name: 'Cold Brew Coffee', price: 75.00, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop&auto=format', description: 'Coffee steeped in cold water for 12+ hours for smooth flavor.' },
        { name: 'Nitro Cold Brew', price: 85.00, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=200&fit=crop&auto=format', description: 'Cold brew infused with nitrogen for a creamy texture.' },
        { name: 'Affogato', price: 70.00, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&auto=format', description: 'Vanilla ice cream topped with a shot of hot espresso.' },
        { name: 'Irish Coffee', price: 90.00, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=200&fit=crop&auto=format', description: 'Coffee with Irish whiskey, sugar, and cream.' },
        { name: 'Turkish Coffee', price: 55.00, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=200&fit=crop&auto=format', description: 'Finely ground coffee brewed with water and served unfiltered.' },
        { name: 'Cortado', price: 65.00, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=200&fit=crop&auto=format', description: 'Equal parts espresso and steamed milk.' }
    ],
    crunchyBurger: [
        { name: 'Classic Cheeseburger', price: 120.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop&auto=format', description: 'Juicy beef patty with melted cheese, lettuce, tomato, and special sauce.' },
        { name: 'Bacon Burger', price: 150.00, image: 'https://recipeslady.com/wp-content/uploads/2025/04/Crispy-Bacon-Burgers-768x960.png', description: 'Classic burger topped with crispy bacon strips.' },
        { name: 'Crispy Fries', price: 60.00, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=200&fit=crop&auto=format', description: 'Golden crispy fries seasoned with sea salt.' },
        { name: 'Chicken Nuggets (8pcs)', price: 100.00, image: 'http://tuconimieiocchi.com/wp-content/uploads/2020/04/Canva-Fried-crispy-chicken-nuggets-with-ketchup-on-white-board.jpg', description: 'Crispy breaded chicken nuggets served with dipping sauce.' },
        { name: 'Double Cheeseburger', price: 160.00, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop&auto=format', description: 'Two juicy beef patties with double cheese and all the fixings.' },
        { name: 'Veggie Burger', price: 110.00, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&h=200&fit=crop&auto=format', description: 'Plant-based patty with fresh vegetables and vegan sauce.' },
        { name: 'Spicy Chicken Burger', price: 130.00, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop&auto=format', description: 'Crispy chicken patty with spicy mayo and jalapenos.' },
        { name: 'Onion Rings', price: 70.00, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&h=200&fit=crop&auto=format', description: 'Crispy battered onion rings served with ranch dip.' },
        { name: 'Mozzarella Sticks', price: 90.00, image: 'https://images.unsplash.com/photo-1541599468348-e96984315621?w=300&h=200&fit=crop&auto=format', description: 'Golden fried mozzarella cheese sticks with marinara sauce.' },
        { name: 'Fish Burger', price: 140.00, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&h=200&fit=crop&auto=format', description: 'Crispy fish fillet with tartar sauce and fresh lettuce.' }
    ],
    chaiGaram: [
        { name: 'Punjabi Samosa', price: 25.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop&auto=format', description: 'Crispy fried pastry filled with spiced potatoes and peas.' },
        { name: 'Onion Pakora', price: 30.00, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&h=200&fit=crop&auto=format', description: 'Crispy fritters made with onions and chickpea flour.' },
        { name: 'Masala Chai', price: 15.00, image: 'https://carameltintedlife.com/wp-content/uploads/2021/01/Masala-Chai-.jpg', description: 'Traditional Indian spiced tea with cardamom, ginger, and cinnamon.' },
        { name: 'Pani Puri', price: 40.00, image: 'http://cdn.theculturetrip.com/wp-content/uploads/2016/04/pani_puri_-_perfect_street_food.jpg', description: 'Hollow puri filled with spiced water, tamarind chutney, and potatoes.' },
        { name: 'Aloo Tikki', price: 35.00, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop&auto=format', description: 'Spicy potato patties served with chutneys.' },
        { name: 'Bhelpuri', price: 45.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop&auto=format', description: 'Puffed rice mixed with vegetables, chutneys, and sev.' },
        { name: 'Dhokla', price: 30.00, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300&h=200&fit=crop&auto=format', description: 'Steamed fermented rice and chickpea flour cake.' },
        { name: 'Kachori', price: 35.00, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop&auto=format', description: 'Deep-fried pastry filled with spiced lentils.' },
        { name: 'Mathri', price: 20.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop&auto=format', description: 'Flaky crispy crackers made with flour and spices.' },
        { name: 'Chivda', price: 50.00, image: 'https://images.unsplash.com/photo-1541599468348-e96984315621?w=300&h=200&fit=crop&auto=format', description: 'Crunchy snack mix with flattened rice, nuts, and spices.' }
    ],
    subway: [
        { name: 'Italian BMT Sub', price: 120.00, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&h=200&fit=crop&auto=format', description: 'Ham, salami, pepperoni with lettuce, tomatoes, and Italian dressing.' },
        { name: 'Turkey & Ham Sub', price: 130.00, image: 'https://tastybrandsk12.com/wp-content/uploads/2023/01/70085_980x1210.jpg', description: 'Sliced turkey and ham with fresh vegetables.' },
        { name: 'Veggie Delight Sub', price: 100.00, image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=300&h=200&fit=crop&auto=format', description: 'Assortment of fresh vegetables with your choice of sauce.' },
        { name: 'Chicken Teriyaki Sub', price: 140.00, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&h=200&fit=crop&auto=format', description: 'Teriyaki-glazed chicken with pineapple and vegetables.' },
        { name: 'Roast Beef Sub', price: 150.00, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&h=200&fit=crop&auto=format', description: 'Thinly sliced roast beef with horseradish sauce.' },
        { name: 'Tuna Sub', price: 125.00, image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=300&h=200&fit=crop&auto=format', description: 'Flaked tuna mixed with mayo and fresh vegetables.' },
        { name: 'Meatball Marinara', price: 135.00, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&h=200&fit=crop&auto=format', description: 'Italian meatballs in marinara sauce with melted cheese.' },
        { name: 'Chicken Caesar Salad', price: 110.00, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop&auto=format', description: 'Grilled chicken with romaine lettuce and Caesar dressing.' },
        { name: 'Club Sub', price: 145.00, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&h=200&fit=crop&auto=format', description: 'Turkey, ham, bacon with lettuce, tomato, and mayo.' },
        { name: 'Buffalo Chicken Sub', price: 140.00, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&h=200&fit=crop&auto=format', description: 'Spicy buffalo chicken with ranch dressing and vegetables.' }
    ],
    wtSmith: [
        { name: 'College Notebook', price: 80.00, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=200&fit=crop&auto=format', description: '200-page ruled notebook perfect for notes and assignments.' },
        { name: 'Gel Pen Set (5pcs)', price: 120.00, image: 'https://m.media-amazon.com/images/I/712n2EDf3DL.jpg', description: 'Smooth-writing gel pens in assorted colors.' },
        { name: 'Scientific Calculator', price: 450.00, image: 'https://c8.alamy.com/comp/B1F3Y6/scientific-calculator-isolated-on-white-background-B1F3Y6.jpg', description: 'Advanced calculator for mathematical and scientific calculations.' },
        { name: 'Color Highlighters (4pcs)', price: 60.00, image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=300&h=200&fit=crop&auto=format', description: 'Fluorescent highlighters in yellow, pink, green, and blue.' },
        { name: 'Sketch Book', price: 100.00, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=200&fit=crop&auto=format', description: 'Blank sketchbook for drawing and creative work.' },
        { name: 'Pencil Box Set', price: 150.00, image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=300&h=200&fit=crop&auto=format', description: 'Complete set of pencils, erasers, and sharpeners.' },
        { name: 'Whiteboard Markers (4pcs)', price: 90.00, image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=300&h=200&fit=crop&auto=format', description: 'Dry-erase markers in black, blue, red, and green.' },
        { name: 'Correction Tape', price: 40.00, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=200&fit=crop&auto=format', description: 'Easy-to-use correction tape for neat corrections.' },
        { name: 'Ruler Set', price: 50.00, image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=300&h=200&fit=crop&auto=format', description: 'Plastic rulers in various sizes for precise measurements.' },
        { name: 'Art Supplies Kit', price: 200.00, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=200&fit=crop&auto=format', description: 'Complete art set with colors, brushes, and sketch pads.' }
    ]
};

function showLanding() {
    document.getElementById('landing').style.display = 'block';
    document.getElementById('login').style.display = 'none';
    document.getElementById('signup').style.display = 'none';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart').style.display = 'none';
    document.getElementById('checkout-modal').classList.remove('show');
}

function showLogin() {
    document.getElementById('landing').style.display = 'none';
    document.getElementById('login').style.display = 'block';
    document.getElementById('signup').style.display = 'none';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart').style.display = 'none';
    document.getElementById('checkout-modal').classList.remove('show');
}

function showSignup() {
    document.getElementById('landing').style.display = 'none';
    document.getElementById('login').style.display = 'none';
    document.getElementById('signup').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart').style.display = 'none';
    document.getElementById('checkout-modal').classList.remove('show');
}

function showDashboard() {
    document.getElementById('landing').style.display = 'none';
    document.getElementById('login').style.display = 'none';
    document.getElementById('signup').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart').style.display = 'none';
    document.getElementById('checkout-modal').classList.remove('show');
    document.getElementById('user-name').textContent = currentUser.name;
}




function showMenu(stall) {
    if (!stall || !menus[stall]) {
        console.error('Invalid stall:', stall);
        return;
    }

    currentStall = stall;
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('menu').style.display = 'block';
    document.getElementById('cart').style.display = 'block';

    const stallNames = {
        bunkyard: 'Bunkyard',
        nescafeMRIS: 'Nescafé (MRIS)',
        nescafeDental: 'Nescafé (Dental)',
        crunchyBurger: 'Crunchy Burger',
        chaiGaram: 'Chai Garam Red Brick',
        subway: 'Subway',
        wtSmith: 'W T Smith'
    };

    document.getElementById('menu-title').textContent = stallNames[stall] + ' Menu';

    const menuItems = document.getElementById('menu-items');
    menuItems.innerHTML = '';

    menus[stall].forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        const isFavorite = favorites.some(fav => fav.name === item.name && fav.stall === stall);
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p class="description">${item.description}</p>
            <p>₹${item.price.toFixed(2)}</p>
            <div class="item-actions">
                <button class="add-to-cart" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
                <button class="favorite-btn ${isFavorite ? 'favorited' : ''}" onclick="toggleFavorite('${item.name}', '${stall}', ${item.price}, '${item.image}', '${item.description.replace(/'/g, "\\'")}')">
                    ${isFavorite ? '❤️' : '🤍'}
                </button>
            </div>
        `;
        menuItems.appendChild(itemDiv);
    });
}

function toggleFavorite(name, stall, price, image, description) {
    const existingIndex = favorites.findIndex(fav => fav.name === name && fav.stall === stall);
    if (existingIndex >= 0) {
        favorites.splice(existingIndex, 1);
    } else {
        favorites.push({ name, stall, price, image, description });
    }
    localStorage.setItem(`petech_favorites_${currentUser.email}`, JSON.stringify(favorites));
    showMenu(currentStall); // Refresh to update favorite buttons
}

function goBackToDashboard() {
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

function goBackToMenu() {
    try {
        document.getElementById('cart').style.display = 'none';
        document.getElementById('checkout-modal').classList.remove('show');
        document.getElementById('menu').style.display = 'block';
        document.getElementById('cart').style.display = 'block';
    } catch (error) {
        console.error('Error navigating back to menu:', error);
        // Fallback: ensure menu is visible
        document.getElementById('menu').style.display = 'block';
    }
}

function goBackToCart() {
    document.getElementById('checkout-modal').classList.remove('show');
    document.getElementById('cart').style.display = 'block';
}

function showOrderHistory() {
    const historyHtml = orderHistory.length > 0 ?
        orderHistory.map(order => `
            <div class="order-card">
                <h4>Order #${order.id}</h4>
                <p><strong>Stall:</strong> ${order.stall}</p>
                <p><strong>Status:</strong> ${order.status}</p>
                <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
                <p><strong>Order Time:</strong> ${new Date(order.orderTime).toLocaleString()}</p>
                ${order.readyTime ? `<p><strong>Ready Time:</strong> ${new Date(order.readyTime).toLocaleString()}</p>` : ''}
                <div class="order-items">
                    ${order.items.map(item => `<small>${item.name} x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}</small>`).join('<br>')}
                </div>
            </div>
        `).join('')
        : '<p>No orders yet. Start ordering your favorite food!</p>';

    document.getElementById('dashboard').innerHTML = `
        <div class="dashboard-header">
            <h2>Order History</h2>
            <button class="back-btn" onclick="showDashboard()">← Back</button>
        </div>
        <div class="history-content">
            ${historyHtml}
        </div>
    `;
}

function showFavorites() {
    const favoritesHtml = favorites.length > 0
        ? favorites.map(item => `
            <div class="favorite-card" onclick="showMenu('${item.stall}')">
                <img src="${item.image}" alt="${item.name}">
                <div class="favorite-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <p class="price">₹${item.price.toFixed(2)}</p>
                    <small>From ${item.stall}</small>
                </div>
            </div>
        `).join('')
        : '<p>No favorites yet. Add some items to your favorites!</p>';

    document.getElementById('dashboard').innerHTML = `
        <div class="dashboard-header">
            <h2>My Favorites</h2>
            <button class="back-btn" onclick="showDashboard()">← Back</button>
        </div>
        <div class="favorites-content">
            ${favoritesHtml}
        </div>
    `;
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name,
            price,
            quantity: 1
        });
    }
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) {
        console.error('Cart items container not found');
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        if (item && typeof item.price === 'number' && typeof item.quantity === 'number') {
            total += item.price * item.quantity;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <span>${item.name || 'Unknown Item'} x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeFromCart(${index})" aria-label="Remove ${item.name || 'item'} from cart">Remove</button>
            `;
            cartItems.appendChild(itemDiv);
        }
    });

    if (cart.length > 0) {
        const totalDiv = document.createElement('div');
        totalDiv.className = 'cart-total';
        totalDiv.innerHTML = `<strong>Total: ₹${total.toFixed(2)}</strong>`;
        cartItems.appendChild(totalDiv);
    } else {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'cart-empty';
        emptyDiv.innerHTML = '<p>Your cart is empty. Add some items from the menu!</p>';
        cartItems.appendChild(emptyDiv);
    }
}

function removeFromCart(index) {
    if (index < 0 || index >= cart.length) {
        console.error('Invalid cart index:', index);
        return;
    }

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}

function checkout() {
    if (!cart || cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Calculate total with booking fee
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    const bookingFee = 10.00;
    const total = subtotal + bookingFee;

    // Populate checkout modal
    const checkoutItems = document.getElementById('checkout-items');
    checkoutItems.innerHTML = '';

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'order-item';
        itemDiv.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
        `;
        checkoutItems.appendChild(itemDiv);
    });

    // Add booking fee and total
    const feeDiv = document.createElement('div');
    feeDiv.className = 'order-item';
    feeDiv.innerHTML = `
        <span>Booking Fee</span>
        <span>₹${bookingFee.toFixed(2)}</span>
    `;
    checkoutItems.appendChild(feeDiv);

    document.getElementById('checkout-total').innerHTML = `
        <div class="order-item">
            <strong>Total: ₹${total.toFixed(2)}</strong>
        </div>
    `;

    // Show checkout modal
    document.getElementById('checkout-modal').classList.add('show');
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.remove('show');
}

function processPayment(event) {
    event.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const paymentMethod = document.getElementById('payment-method').value;

    if (!name || !email || !phone || !paymentMethod) {
        alert('Please fill in all required fields.');
        return;
    }

    // Calculate total
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    const bookingFee = 10.00;
    const total = subtotal + bookingFee;

    // Close checkout modal
    closeCheckoutModal();

    // Generate random ready time
    const randomTime = Math.floor(Math.random() * 30) + 10; // 10-40 minutes
    const readyTime = new Date(Date.now() + randomTime * 60000);

    // Create order object
    const order = {
        id: Date.now(),
        items: [...cart],
        subtotal: subtotal,
        bookingFee: bookingFee,
        total: total,
        stall: currentStall,
        paymentMethod: paymentMethod,
        orderTime: new Date().toISOString(),
        readyTime: readyTime.toISOString(),
        status: 'confirmed',
        qrCode: generateQRCode()
    };

    // Save to order history
    orderHistory.push(order);
    localStorage.setItem(`petech_orders_${currentUser.email}`, JSON.stringify(orderHistory));

    // Show success notification
    const stallNames = {
        bunkyard: 'Bunkyard',
        nescafeMRIS: 'Nescafé (MRIS)',
        nescafeDental: 'Nescafé (Dental)',
        crunchyBurger: 'Crunchy Burger',
        chaiGaram: 'Chai Garam Red Brick',
        subway: 'Subway',
        wtSmith: 'W T Smith'
    };

    document.getElementById('notification-message').innerHTML = `
        <div style="text-align: center;">
            <h3>🎉 Booking Confirmed!</h3>
            <p>Thank you ${name}! Your order has been placed successfully.</p>
            <p><strong>Order ID:</strong> #${order.id}</p>
            <p><strong>Ready at:</strong> ${readyTime.toLocaleTimeString()}</p>
            <p><strong>Collect from:</strong> ${stallNames[currentStall]}</p>
            <div style="margin: 20px 0;">
                <img src="${order.qrCode}" alt="QR Code" style="width: 100px; height: 100px;">
                <p><small>Show this QR code when collecting your order</small></p>
            </div>
            <p>Waiting for stall owner to accept...</p>
        </div>
    `;
    document.getElementById('notification').style.display = 'block';

    // Simulate stall acceptance after 2-5 seconds
    setTimeout(() => {
        order.status = 'accepted';
        localStorage.setItem(`petech_orders_${currentUser.email}`, JSON.stringify(orderHistory));

        document.getElementById('notification-message').innerHTML = `
            <div style="text-align: center;">
                <h3>✅ Order Accepted!</h3>
                <p>Your order has been accepted by the stall owner.</p>
                <p><strong>Ready at:</strong> ${readyTime.toLocaleTimeString()}</p>
                <p><strong>Collect from:</strong> ${stallNames[currentStall]}</p>
                <div style="margin: 20px 0;">
                    <img src="${order.qrCode}" alt="QR Code" style="width: 100px; height: 100px;">
                </div>
                <p style="color: #ff6b6b; font-weight: bold;">Please collect your order on time!</p>
            </div>
        `;
    }, Math.random() * 3000 + 2000); // 2-5 seconds

    // Set up ready notification
    const timeUntilReady = readyTime.getTime() - Date.now();
    if (timeUntilReady > 0) {
        setTimeout(() => {
            if (Notification.permission === 'granted') {
                new Notification('PETech - Order Ready!', {
                    body: `Your order from ${stallNames[currentStall]} is ready for pickup!`,
                    icon: '/favicon.ico'
                });
            }

            document.getElementById('notification-message').innerHTML = `
                <div style="text-align: center;">
                    <h3>🚨 Order Ready!</h3>
                    <p style="color: #ff6b6b; font-weight: bold; font-size: 1.2em;">Your order is ready for pickup now!</p>
                    <p><strong>Collect from:</strong> ${stallNames[currentStall]}</p>
                    <div style="margin: 20px 0;">
                        <img src="${order.qrCode}" alt="QR Code" style="width: 100px; height: 100px;">
                    </div>
                    <p>Show this QR code to collect your order.</p>
                </div>
            `;
            document.getElementById('notification').style.display = 'block';
        }, timeUntilReady);
    }

    // Clear cart and form
    cart = [];
    updateCart();
    document.getElementById('checkout-form').reset();

    // Return to dashboard
    document.getElementById('menu').style.display = 'none';
    document.getElementById('cart').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
}

function generateQRCode() {
    // Simple QR code placeholder - in a real app, you'd use a QR code library
    return `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=ORDER_${Date.now()}`;
}

function closeNotification() {
    document.getElementById('notification').style.display = 'none';
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Request notification permission
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }

        // Check if user is already logged in
        const savedUser = localStorage.getItem('petech_current_user');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            orderHistory = JSON.parse(localStorage.getItem(`petech_orders_${currentUser.email}`) || '[]');
            favorites = JSON.parse(localStorage.getItem(`petech_favorites_${currentUser.email}`) || '[]');
            showDashboard();
        } else {
            showLanding();
        }

        // Initialize cart if not already done
        if (typeof cart === 'undefined') {
            cart = [];
        }
        updateCart();
    } catch (error) {
        console.error('Error initializing app:', error);
        showLanding();
    }
});

// Save current user session
function saveSession() {
    if (currentUser) {
        localStorage.setItem('petech_current_user', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('petech_current_user');
    }
}

// Update logout to clear session
function logout() {
    currentUser = null;
    cart = [];
    orderHistory = [];
    favorites = [];
    localStorage.removeItem('petech_current_user');
    showLanding();
}

// Update login and signup to save session
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('petech_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        orderHistory = JSON.parse(localStorage.getItem(`petech_orders_${user.email}`) || '[]');
        favorites = JSON.parse(localStorage.getItem(`petech_favorites_${user.email}`) || '[]');
        saveSession();
        showDashboard();
    } else {
        alert('Invalid email or password');
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const role = document.getElementById('signup-role').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;

    const users = JSON.parse(localStorage.getItem('petech_users') || '[]');

    if (users.find(u => u.email === email)) {
        alert('Email already registered');
        return;
    }

    const newUser = { name, email, role, phone, password };
    users.push(newUser);
    localStorage.setItem('petech_users', JSON.stringify(users));

    currentUser = newUser;
    orderHistory = [];
    favorites = [];
    saveSession();
    showDashboard();
}