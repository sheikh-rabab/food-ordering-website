const userData=sessionStorage.getItem("user");//TO check if user is logged in

if(!userData){
    alert("Please Login First.")
    window.location.href="/login"
}else{
    const user=JSON.parse(userData);

    document.querySelector(".user-name").textContent=user.name;
    document.querySelector(".user-location").textContent=user.location;

    fetchRestaurants(user.location);
}

//Fetch restaurants fn from backend
async function fetchRestaurants(location){
     console.log("Fetching from:", `http://localhost:8800/restaurants/${location}`);
    try{
        const response=await fetch(`http://localhost:8800/restaurants/${location}`);
        if(!response.ok){
            throw new Error("Failed to fetch restaurants");
        }
        const data=await response.json();
        document.querySelector(".loading-container").style.display="none";
        //document.querySelector(".searched-areas").textContent=data.searchedAreas.join(", ");

        displayRestaurants(data.restaurants);
    }catch(error){
        console.error(error);
        document.querySelector(".loading-container").style.display="none";
        document.querySelector('.restaurant-list').innerHTML=`<div class="error">Error loading restaurants. Please try again later.</div>`
    }
    
}

function displayRestaurants(restaurants){
    const restaurantList=document.querySelector(".restaurant-list");

    if(restaurants===0){
        restaurantList.innerHTML=
        `<div class="no-restaurants">No restaurants found in your area yet.</div>`
        return;
    }
            restaurantList.innerHTML = restaurants.map(restaurant => `
        <div class="restaurant-card">
            <div class="restaurant-detail">
                <div class="restaurant-name">${restaurant.Name}</div>
                <div class="restaurant-location">📍 ${restaurant.Location}</div>
                <div class="restaurant-cuisine">🍽️ ${restaurant.Cuisine_Type || 'Various'}</div>
                ${restaurant.Rating ? `<div class="restaurant-rating">⭐ ${restaurant.Rating}/5</div>` : ''}
            </div>
            <a href="/menu?id=${restaurant.id}&name=${encodeURIComponent(restaurant.Name)}" class="view-menu-btn">
                View Menu
            </a>
        </div>
    `).join('');
}

function logout(){
    sessionStorage.removeItem("user");
    alert("Logged Out Successfully");
    window.location.href="/login";
}