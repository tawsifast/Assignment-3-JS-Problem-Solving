/*function signature/sample */

function gonoVote(array) {
    let haCount =0 ;
    let naCount =0;

    if(!Array.isArray(array)){
        return "Invalid";
    }
    for(let hana of array){
    if(hana.includes("ha")){
        haCount++;
    };
    if(hana.includes("na")){
        naCount++;
    }
}
    if(haCount == naCount){
        return "equal";
    }
    if(haCount > naCount){
        return true;
    }
    if(haCount < naCount){
        return false;
    }


}
const arr = ["ha", "na", "ha", "na"];
console.log(gonoVote(arr))


