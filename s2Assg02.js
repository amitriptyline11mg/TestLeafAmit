// Length of last word & Anagram

function lastWordLength(str){
    
    
    // Task 01
    // Trim the string to remove any spaces at the start or end & then split the string
    const words = str.trim().split(' ');
    const lastWord = words[words.length-1]

    // TAsk 02
    return lastWord.length;
}


const lWord = lastWordLength('Hey my name is Amit');
console.log('Last word length is', lWord);

// -----------------

// Task 2

function AnagramCheck(str1, str2){

    // For removing all the spaces i will write a regex
    const clearStr1 = str1.replace(/\s+/g, '').toLowerCase();
    const clearStr2 = str2.replace(/\s+/g, '').toLowerCase();

    // Sor the characeters: split-sort-join
    const sortStr1 = clearStr1.split('').sort().join('');
    const sortStr2 = clearStr2.split('').sort().join('');

    // retrn the boolean result
    return sortStr1 === sortStr2;


    // const 
}

let myString1 = 'Lemon';
let myString2 = 'Melon';

// AnagramCheck('XDA', 'ABS');
console.log(AnagramCheck('XDA', 'ABS'));

if(AnagramCheck(myString1, myString2)){
    console.log(`${myString1} and ${myString2} are anagrams!`)
}else{
    console.log(`${myString1} and ${myString2} are not an anagram`);
}

let myString3 = 'Lemon';
let myString4 = 'Mango';

if(AnagramCheck(myString3, myString4)){
    console.log(`${myString3} and ${myString4} are anagrams!`)
}else{
    console.log(`${myString3} and ${myString4} are not an anagram`);
}