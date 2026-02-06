/*function signature/sample */
function validOtp(otp) {
    // let size = otp.length;  
    if(typeof otp !== "string"){
        return "Invalid";
    };
    if(otp.startsWith("ph-") && otp.length === 8){
        return true;
    }else{
        return false;
    }

}
// const prefix = "ph-"
console.log(validOtp("23433"));


