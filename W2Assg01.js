// Reverse the string & chech palindrome

let myString = 'malayalam'


function reversMyString(str) {

    let chars = str.split(''); // a,m,i,t
    let reversed = "";

    for(let i= chars.length-1; i>=0; i--){
        reversed = reversed+chars[i];
    }

    return reversed

};

function isPalindrome(str){
    let reversed = reversMyString(str);

    if (str === reversed){  // I am using strict equality operator
        return true;
    }else{
        return false;
    }
       
}
console.log('Original: ', myString);
console.log('Reversed: ', reversMyString(myString)); 


if(isPalindrome(myString)){
    console.log(myString, ': is a palindrome');
}else{
    console.log(myString, ': is not a palindrome');
}


