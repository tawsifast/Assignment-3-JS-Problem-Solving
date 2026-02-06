/*function signature/sample */
function newPrice(currentPrice , discount ) {

    let discountPrice = (currentPrice * discount)/100;
    let totalPrice = currentPrice - discountPrice;

    if(typeof currentPrice !== "number" || typeof discount !== "number"){
        return "Invalid"
    }
    
     if(discount < 0 || discount > "100"){
        return "Invalid";
    }
    return totalPrice.toFixed(3);
}
console.log(newPrice(1795,34));


