
let count = 0; 

function addToCart() {
    count++; 
    const cartBadge = document.getElementById('cart-count');
    
    if (cartBadge) {
        cartBadge.style.display = 'inline-block'; 
        cartBadge.innerText = count;
        
       
        alert("Item added to cart!");
    }
}