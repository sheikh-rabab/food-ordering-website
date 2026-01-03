const userData=sessionStorage.getItem("user");

if(!userData){
    window.location.href="/login";
}else{
    sessionStorage.getItem("orderId");
    sessionStorage.removeItem("cart");
    sessionStorage.removeItem("restaurant_id");
    sessionStorage.removeItem("restaurant_name");
    sessionStorage.removeItem("orderId");
}
function orderMore() {
    window.location.href = "/mainpage";
}