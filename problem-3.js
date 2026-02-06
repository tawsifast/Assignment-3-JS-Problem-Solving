/*function signature/sample */
function finalScore (omr) {
 
    if(typeof omr !== "object" || omr == Array.isArray(omr) ){
        return "Invalid"
    }
    
    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;
    let wrongNumberCalculation = wrong / 2;
    let total = right - wrongNumberCalculation;
    let finalscore = Math.round(total)
    if( right + wrong + skip !==100 ){
        return "Invalid"
    }
    return finalscore;
    
}
const mark={ right: 67, wrong: 23, skip: 10 } ;
console.log(finalScore(mark))


