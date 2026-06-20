function validateCard(){
    const cardnumber=document.getElementById('cardnumber').value.replace(/\s+/g,'');
    const result=document.getElementById('result');
if(cardnumber===""){
    result.textContent ="Please enter a Card Number";
    result.style.color ="red";
    return;
}
if(!/^\d+$/.test(cardnumber)){
    result.textContent ="Card number must contain only digits";
    result.style.color="red";
    return;
}
if(luhnCheck(cardnumber)){
    result.textContent ="Valid Credit Card !!";
    result.style.color ="green";
}else{
    result.textContent ="Invalid Credit Card **";
    result.style.color ="red";
}
}
function luhnCheck(number){
    let sum=0;
    let shouldDouble=false;
    for(let i=number.length-1;i>=0;i--){
        let digit =parseInt(number.charAt(i));
        if(shouldDouble){
            digit *=2;
            if(digit>9) digit-=9;
        }
        sum+=digit;
        shouldDouble = !shouldDouble;
    }
    return sum%10 ===0;
}