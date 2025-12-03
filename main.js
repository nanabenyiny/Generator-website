// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Product Data
const products = [
    {
        id: 1,
        name: "Industrial Diesel 100kW",
        description: "Heavy-duty diesel generator for industrial applications with automatic voltage regulation.",
        image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
        power: "100 kW",
        fuel: "Diesel",
        noise: "75 dB",
        price: "$18,500"
    },
    {
        id: 2,
        name: "Portable Gasoline 8kW",
        description: "Compact and portable gasoline generator perfect for job sites and emergency backup.",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        power: "8 kW",
        fuel: "Gasoline",
        noise: "68 dB",
        price: "$2,800"
    },
    {
        id: 3,
        name: "Natural Gas 250kW",
        description: "High-capacity natural gas generator for continuous operation in commercial facilities.",
        image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
        power: "250 kW",
        fuel: "Natural Gas",
        noise: "82 dB",
        price: "$42,000"
    },
    {
        id: 4,
        name: "Silent Diesel 30kW",
        description: "Ultra-quiet diesel generator with soundproof enclosure for residential areas.",
        image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
        power: "30 kW",
        fuel: "Diesel",
        noise: "62 dB",
        price: "$12,900"
    }
];

// Generate Product Cards
const productsGrid = document.getElementById('productsGrid');

products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
        <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-specs">
                <div class="spec">
                    <div class="spec-value">${product.power}</div>
                    <div class="spec-label">Power</div>
                </div>
                <div class="spec">
                    <div class="spec-value">${product.fuel}</div>
                    <div class="spec-label">Fuel</div>
                </div>
                <div class="spec">
                    <div class="spec-value">${product.noise}</div>
                    <div class="spec-label">Noise</div>
                </div>
            </div>
            <div class="product-price">${product.price}</div>
            <a href="#customizer" class="product-button">Customize This Model</a>
        </div>
    `;
    productsGrid.appendChild(productCard);
});

// Generator Customizer Logic
const powerRange = document.getElementById('powerRange');
const powerValue = document.getElementById('powerValue');
const noiseRange = document.getElementById('noiseRange');
const noiseValue = document.getElementById('noiseValue');
const fuelType = document.getElementById('fuelType');
const colorOptions = document.querySelectorAll('.color-option');
const weatherproofCheck = document.getElementById('weatherproof');
const remoteStartCheck = document.getElementById('remoteStart');
const autoTransferCheck = document.getElementById('autoTransfer');
const generatorImage = document.getElementById('generatorImage');

// Preview elements
const previewPower = document.getElementById('previewPower');
const previewFuel = document.getElementById('previewFuel');
const previewNoise = document.getElementById('previewNoise');
const previewColor = document.getElementById('previewColor');
const previewOptions = document.getElementById('previewOptions');
const totalPrice = document.getElementById('totalPrice');
const orderButton = document.getElementById('orderButton');

// Base price calculation
let basePrice = 10000; // Base price for 50kW generator
let additionalOptionsPrice = 0;

// Update preview and price when controls change
function updateCustomizer() {
    // Update displayed values
    powerValue.textContent = powerRange.value;
    noiseValue.textContent = noiseRange.value;
    
    // Update preview
    previewPower.textContent = `${powerRange.value} kW`;
    previewFuel.textContent = fuelType.options[fuelType.selectedIndex].text;
    previewNoise.textContent = `${noiseRange.value} dB`;
    
    // Calculate base price based on power (base price + $200 per kW above 50)
    const power = parseInt(powerRange.value);
    let calculatedPrice = basePrice;
    
    if (power > 50) {
        calculatedPrice += (power - 50) * 200;
    }
    
    // Adjust price based on fuel type
    const fuel = fuelType.value;
    if (fuel === 'natural-gas') calculatedPrice += 1500;
    if (fuel === 'propane') calculatedPrice += 1000;
    
    // Adjust price based on noise level (quieter costs more)
    const noise = parseInt(noiseRange.value);
    if (noise < 70) calculatedPrice += (70 - noise) * 100;
    
    // Calculate additional options price
    additionalOptionsPrice = 0;
    const selectedOptions = [];
    
    if (weatherproofCheck.checked) {
        additionalOptionsPrice += 500;
        selectedOptions.push("Weatherproof");
    }
    
    if (remoteStartCheck.checked) {
        additionalOptionsPrice += 300;
        selectedOptions.push("Remote Start");
    }
    
    if (autoTransferCheck.checked) {
        additionalOptionsPrice += 800;
        selectedOptions.push("Auto Transfer");
    }
    
    // Update options preview
    if (selectedOptions.length > 0) {
        previewOptions.textContent = selectedOptions.join(", ");
    } else {
        previewOptions.textContent = "None";
    }
    
    // Update total price
    const total = calculatedPrice + additionalOptionsPrice;
    totalPrice.textContent = `$${total.toLocaleString()}`;
    
    // Update order button text
    orderButton.textContent = `Order This Generator - $${total.toLocaleString()}`;
}

// Event listeners for customizer controls
powerRange.addEventListener('input', updateCustomizer);
noiseRange.addEventListener('input', updateCustomizer);
fuelType.addEventListener('change', updateCustomizer);
weatherproofCheck.addEventListener('change', updateCustomizer);
remoteStartCheck.addEventListener('change', updateCustomizer);
autoTransferCheck.addEventListener('change', updateCustomizer);

// Color selection
colorOptions.forEach(option => {
    option.addEventListener('click', function() {
        // Remove selected class from all options
        colorOptions.forEach(opt => opt.classList.remove('selected'));
        // Add selected class to clicked option
        this.classList.add('selected');
        
        // Update preview color
        const color = this.getAttribute('data-color');
        previewColor.textContent = color.charAt(0).toUpperCase() + color.slice(1);
        
        // Update generator image based on color (in a real app, you'd swap images)
        // For demo, we'll just add a filter to simulate color change
        const hueRotations = {
            red: 0,
            blue: 200,
            black: 0,
            yellow: 50
        };
        
        const saturation = color === 'black' ? 0 : 100;
        generatorImage.style.filter = `hue-rotate(${hueRotations[color]}deg) saturate(${saturation}%)`;
    });
});

// Initialize customizer
updateCustomizer();

// Order button functionality
orderButton.addEventListener('click', function() {
    const power = powerRange.value;
    const fuel = fuelType.options[fuelType.selectedIndex].text;
    const noise = noiseRange.value;
    const color = document.querySelector('.color-option.selected').getAttribute('data-color');
    const options = [];
    
    if (weatherproofCheck.checked) options.push("Weatherproof Enclosure");
    if (remoteStartCheck.checked) options.push("Remote Start System");
    if (autoTransferCheck.checked) options.push("Automatic Transfer Switch");
    
    const optionsText = options.length > 0 ? options.join(", ") : "None";
    const price = totalPrice.textContent;
    
    alert(`Thank you for your order!\n\nGenerator Specifications:\n- Power: ${power} kW\n- Fuel: ${fuel}\n- Noise: ${noise} dB\n- Color: ${color}\n- Options: ${optionsText}\n\nTotal Price: ${price}\n\nOur sales team will contact you shortly to finalize your order.`);
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to a server
    // For this demo, we'll just show a success message
    alert(`Thank you, ${name}! Your message has been sent. We will contact you at ${email} or ${phone} within 24 hours.`);
    
    // Reset form
    contactForm.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});