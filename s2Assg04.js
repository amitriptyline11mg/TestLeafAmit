// categorize a number as positive, negative, or zero

function numberGender(num){

    let result;

    if(num>0){
        result = 'Positive';
    }else if(num<0){
        result = 'Negative';
    }else{
        result = 'Zero!'
    }

    return result;
}

console.log(numberGender(3));
console.log(numberGender(-3));
console.log(numberGender(0));