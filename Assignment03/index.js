//que-01

function countCharacters(str){
    let B  = [0,0];
    for(let i = 0; i<str.length;i++){
        if(str[i]==='A'){
            B[0]++;
        } else if(str[i]==='D'){
            B[1]++;
        }
    }
    return B;
}
console.log(countCharacters("AbaDd"));

//que-02
function countHead(string){
    let freq ={};
    for(let char of string){
        if(freq[char]){
            freq[char]++;
        }else{
            freq[char] = 1;
        }
    }
    let result = "";
    for(let ch = 97;ch<=122;ch++){
        let char = String.fromCharCode(ch);
        if(freq[char]>1){
            result += char + freq[char];
        }
    }
    return result;
}3

console.log(countHead("prepbytes"));

//que-03
function countVowels(str){
    let count = 0;
    for(let i = 0; i<str.length;i++){
        if(str[i]==='a'|| str[i]==='e'||str[i]==='o'||str[i]==='i'||str[i]==='u'){
            count++;
        }
    }
    return count;
}

console.log(countVowels("prepbytes"));

//que-04
function Concatenate_Strings(str1,str2){
    let str3 = "";
    for(let i = 0;i<str1.length;i++){
        str3 = str3 + str1[i];
    }
    for(let i = 0;i<str2.length;i++){
        str3 = str3 + str2[i];
    }
    return str3;
}

console.log(Concatenate_Strings("prep","bytes"));

///que-05
function  findLength(str){
    let length = 0;
    for(let i = 0;i<str.length;i++){
        length++;
    }
    return length;
}

console.log(findLength("CeDqe"));

//que-06
function Game_Winner(str){
    let Aditya = 0;
    let Danish = 0;
    for(let i = 0; i<str.length;i++){
        if(str[i]==='A'){
            Aditya++;
        }else if(str[i]==='D'){
            Danish++;
        }else{
            return "Draw";
        }
    }
    if(Aditya > Danish){
        return "Aditya";
    }else if(Danish > Aditya){
        return "Danish";
    }else{
        return "Draw";
    }
}

console.log(Game_Winner("ADDAAADDDDD"));

//que - 07
function joinStrings(str1,str2){
    let str3 = "";
    for(let i = 0;i<str1.length;i++){
        str3 = str3 + str1[i];
    }
    for(let i = 0;i<str2.length;i++){
        str3 = str3 + str2[i];
    }
    return str3;
}
console.log(joinStrings("PrepBytes","Technologies"));

//que-08
function Plain_Check(str){
    let i = 0;
    let j = str.length - 1;
    for(let i = 0;i<str.length;i++){
        if(str[i]===str[j]){
            i++;
            j--;
        } else {
            return false;
        }
        return true;
    }
}
console.log(Plain_Check("madam"));

//que-09
function Reverse_String(str){
    let reversed = "";
    for(let i = str.length - 1;i>=0;i--){
        reversed = reversed + str[i];
    }
    return reversed;
}
console.log(Reverse_String("I am utkarsh raj"));

//que-10
function  String_Match(str1,str2){
    for(let i = 0;i<str1.length;i++){
        if(str1[i]!==str2[i]){
            return "NO";
        }
        return "YES";
    }
}
console.log(String_Match("prepbytes","prepbytes"));

//que-11
function Replace(str, pattern, text) {
    let ans = "";
    for (let i = 0; i < str.length; i++) {
        if (str.slice(i, i + pattern.length) === pattern) {
            ans += text;
            i += pattern.length - 1;
        } else {
            ans += str[i];
        }
    }
    return ans;
}
console.log(Replace("Hi, I am You.You Prepbytes.", "You.You", ""));

//que-12
function Split_the_String(str) {
    let word = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== " ") {
            word += str[i];
        } else {
            console.log(word);
            word = "";
        }
    }
    console.log(word);
}

Split_the_String("I am Utkarsh Raj");

//que-13
function Count_Consonants(str){
    let countC = 0;
    let countV = 0
    for(let i = 0;i<str.length;i++){
        if(str[i]!=='a' && str[i]!=='e' && str[i]!=='i' && str[i]!=='o' && str[i]!=='u'){
            countC++;
        }else{
            countV++;
        }
    }
    return countV+" "+countC;
}
console.log(Count_Consonants("prepbytes"));
