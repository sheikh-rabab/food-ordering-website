const userData = sessionStorage.getItem("user");

let user, userId, userLocation, userAddress;
if(!userData) {
    alert("Please login first");
    window.location.href = "/login";
}else{
    user=JSON.parse(userData);
    userId=user.id
    userLocation=user.Location
    userAddress=user.Address
    document.querySelector('.user-name').textContent=user.name;
}
const cartData = sessionStorage.getItem('cart');
const cart = cartData ? JSON.parse(cartData) : [];
const restaurantId=sessionStorage.getItem('restaurant_id');
const restaurantName=sessionStorage.getItem('restaurant_name');
document.querySelector('.back-btn').href=`/menu?id=${restaurantId}&name=${restaurantName}`


displayOrders()
updateTotal()

function displayOrders(){
    const orderS=document.querySelector(".orders")
    orderS.innerHTML = cart.map(item =>`
        <div class="order-item" data-id="${item.id}">
            <div class="item-info">
                <span class="name">${item.name}</span>
                <span class="item-price">Tk ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div class="quantity-controls">
                <button class="minus-btn" onclick="removeItem(${item.id})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="add-to-cart-btn" onclick="addItem(${item.id})">+</button>
            </div>
        </div>
    `).join('');
}
function addItem(id){
    const existing = cart.find(item=>item.id===id)
    if(existing){
        existing.quantity++
    }
    sessionStorage.setItem('cart', JSON.stringify(cart));
    displayOrders()
    updateTotal()
}
function removeItem(id){
    const existing = cart.find(item=>item.id===id)
    if(existing){
        existing.quantity--
        if(existing.quantity===0){
                cart.splice(cart.indexOf(existing), 1);
        }
    
    }

    if(cart.length===0){
        window.location.href=`/menu?id=${restaurantId}&name=${restaurantName}`
    }
    sessionStorage.setItem('cart', JSON.stringify(cart));
    displayOrders()
    updateTotal()
}
function updateTotal(){
    const subtotal=cart.reduce((sum, item)=>sum+(item.price*item.quantity),0);
    const delivery=50;
    const vat=subtotal*0.05;
    const total=subtotal+delivery+vat;
    
    const priceContainer=document.querySelector('.price');
    priceContainer.innerHTML=`
        <div class="price-row">
            <span>Subtotal:</span>
            <span>Tk ${subtotal.toFixed(2)}</span>
        </div>
        <div class="price-row">
            <span>Delivery Fee:</span>
            <span>Tk ${delivery.toFixed(2)}</span>
        </div>
        <div class="price-row">
            <span>VAT (5%):</span>
            <span>Tk ${vat.toFixed(2)}</span>
        </div>
        <div class="price-row total">
            <span>Total:</span>
            <span>Tk ${total.toFixed(2)}</span>
        </div>
    `;
    return {subtotal,delivery,vat,total}
}
document.querySelector(".payment-btn").addEventListener("click", async function () {
    const prices=updateTotal()
    const summaryData={
        user_id:userId,
        address:userAddress,
        location:userLocation,
        restaurant_id:restaurantId,
        cart:cart,
        total:prices.total,
        delivery_fee:prices.delivery,
        vat:prices.vat
    }
    try{
        const response=await fetch(`http://localhost:8800/api/orders`,{
            method:"POST",
            headers:{"content-type":"application/json"},
            body:JSON.stringify(summaryData)
        })
        const result=await response.json();
        alert(result.message);
        if(response.ok){
            sessionStorage.setItem("orderId", result.orderId);
            window.location.href="/confirm";
        }
    }catch(err){
        console.log(err);
        alert("Something Went Wrong.");
}
})