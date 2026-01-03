const userData = sessionStorage.getItem("user");

if(!userData) {
    alert("Please login first");
    window.location.href = "/login";
}else{
    const user=JSON.parse(userData);
    document.querySelector('.user-name').textContent=user.name;
}
/* 
- to fetch menu of the specific restaurant, i will send get req from here to server.js and
await response.
- but to send req, this file needs to figure which restaurant has been clicked, so basically
this page will have to find a way to access the location that can be found from url and browser
*/
const urlParams=new URLSearchParams(window.location.search);
/*since in server.js we planned to send response in json format, user location will be in an 
object. So we search => location in obj form inside => window which is basically the whole
browser body in a document(DOM) & to do this we use URLSearchParams a JS class that helps us
do our search. Since, we will get an obj, we use "new" to create new instance of an obj.
now we store it in a variable
*/
const restaurant_id=urlParams.get('id');
const restaurant_name=urlParams.get('name');
/*Now we have actually specified that once we search location, then what to retrieve from url*/

/*Now as usual we first create a condition for if no id or name is found we need to show an 
error message to the user. We will dynamically add that message*/
if(!restaurant_id||!restaurant_name){
    document.querySelector(".loading-container").style.display="none";
    document.querySelector('.menu-container').innerHTML=`
    <div class="error">Error Loading Menu. Please Go Back & Try Again Later</div>
    `
} 
    /*But if an id or name is found, we must first display the name and then the menu, for
    that we now need to create the function for fetching the menu from server*/ 
else{
    document.querySelector('.restaurant-name').textContent=restaurant_name;//shows the restaurant name
    fetchMenu(restaurant_id)
}

async function fetchMenu(restaurant_id){
    try{
        const response=await fetch(`http://localhost:8800/api/menu/${restaurant_id}`);
        if(!response.ok){
            throw new Error("Failed to fetch menu");
        }
        const data=await response.json();
        console.log("Data received:", data);
        console.log("Menu items:", data.menu_items); 
        /*since with response loading screen is not required anymore so dynamically remove it*/
        document.querySelector(".loading-container").style.display="none";

        /*Now to display the received menu response we need a function */
        displayMenu(data.menu_items)/*I named menu_items in the server.js res(200) */
    }catch(error){
        console.error(error);
        document.querySelector(".loading-container").style.display="none";
        document.querySelector('.menu-container').innerHTML=`<div class="error">Error loading menu. Please try again later.</div>`
    }
}
/*now we write how to display function after fetching, menu.js receives response, it should
display each items designed in a card format but before that, the file will make sure to 
categorize each item in their respected category. so we need a function for that and we will
call that function inside display function.
since menu.js has the menu, i think what the category function should find the items first
then return each of in an array/obj format for that specific category. once that part is
ensured, we will make another function to dynamically add html/css structure and style to 
present each of the items in that category. so we will call this design fn inside the create
collection function. so essentially the nesting of function should be 
displayMenu(groupByCategory(createMenuItems)) */
function displayMenu(menu_items){
    const menuContainer=document.querySelector('.menu-container');
    if(!menu_items || menu_items.length === 0){
        menuContainer.innerHTML = 
            '<div class="no-items">No menu items available yet.</div>';
        return;
    }
    const groupItems=groupByCategory(menu_items);
    let html=''
    for(const[category,items] of Object.entries(groupItems)){
        html+=`
        <div class="menu-section">
                <h2 class="category-title">${category}</h2>
                <div class='menu-items'>
                ${items.map(item=>createMenuItem(item)).join('')}
                </div>
        </div>
        `
        menuContainer.innerHTML=html
    }
}

function groupByCategory(menu_items){
    const grouped={}
    menu_items.forEach(item => {
        const category=item.category||'Others';
        if(!grouped[category]){
            grouped[category]=[]
        }
        grouped[category].push(item)
    });
    return grouped;
}
function createMenuItem(item){
    const isAvailable=item.available!==false&&item.available!==0;
    const unavailableClass=isAvailable? '':'Unavailable';

    return `
    <div class="menu-items" data-id="${item.id}">
    <div class="item-name">
    ${item.item_name}
    ${!isAvailable ? '<span class="unavailable-badge">Unavailable</span>' : ''}
    </div>
    ${item.description ? `<div class="item-description">${item.description}</div>` : ''}
    <div class="item-footer">
        <div class="item-price">Tk ${parseFloat(item.price).toFixed(2)}</div>
                ${isAvailable?
                    
        `<button class="add-to-cart-btn" onclick="addToCart(${item.id}, '${item.item_name.replace(/'/g, "\\'").replace(/"/g, '&quot;')}', ${item.price})">
        <i class="fa-solid fa-plus"></i>
        </button>
        <div class="quantity-controls" style="display:none">
        <button class="minus-btn" onclick="removeCart(${item.id})"><i class="fa-solid fa-minus"></i></button>
        <span class="quantity">1</span>
        <button class="plus-btn" onclick="addToCart(${item.id},'${item.item_name.replace(/'/g, "\\'").replace(/"/g, '&quot;')}',${item.price})"><i class="fa-solid fa-plus"></i></button>
        </div>
        `:''}
        </div>
    </div>
    `
}
document.querySelector(".checkout").style.display='none'
const cart=[]
function addToCart(id,name,price){
    const itemDiv = document.querySelector(`[data-id="${id}"]`);
    const existing = cart.find(item=>item.id===id)
    if(existing){
        existing.quantity++
    }else{
    cart.push({id:id,name:name,price:price,quantity:1})
    itemDiv.querySelector(".add-to-cart-btn").style.display = 'none';
    itemDiv.querySelector(".quantity-controls").style.display = 'inline-flex';
    }
    itemDiv.querySelector(".quantity").textContent=cart.find(item=>item.id===id).quantity
    if(cart.length>0){
        document.querySelector(".checkout").style.display='block'
    }
    updateTotal()
}
function removeCart(id,price){
    const itemDiv = document.querySelector(`[data-id="${id}"]`);
    const existing = cart.find(item=>item.id===id)
    if(existing){
        existing.quantity--
    }
    if(existing.quantity===0){
            cart.splice(cart.indexOf(existing), 1);
            itemDiv.querySelector('.add-to-cart-btn').style.display = 'inline-block';
            itemDiv.querySelector('.quantity-controls').style.display = 'none';
        }else{
        itemDiv.querySelector('.quantity').textContent = existing.quantity;
    }

    if(cart.length===0){
        document.querySelector(".checkout").style.display="none"
    }
    updateTotal()
}

function updateTotal(){
    const price=cart.reduce((sum,item)=>sum+(item.price*item.quantity),0)
    if(price===0){
        document.querySelector(".total-price").style.display='none'
    }else{
    document.querySelector(".total-price").style.display='inline-block'
    document.querySelector(".total-price").textContent=`Total: Tk ${price}`
    }
}
document.querySelector('.checkout').addEventListener('click',function (){
    sessionStorage.setItem('cart', JSON.stringify(cart));
    sessionStorage.setItem('restaurant_id', restaurant_id);
    sessionStorage.setItem('restaurant_name', restaurant_name);
    window.location.href="/checkout"
})