/*function signature/sample */

function  analyzeText(str) {

    if(typeof str !== "string" || str ===""){
        return "Invalid"
    }

    let token = str.split(" ").join("").length;
    let arrays = str.split(" ");
    let longWords = ""; 

    for(let word of arrays){
        if(word.length > longWords.length){
            longWords = word;
        }
    } 
return{
    longwords:longWords,
    token,
}
}      
const line = "I am a little honest person";
console.log(analyzeText(line))



