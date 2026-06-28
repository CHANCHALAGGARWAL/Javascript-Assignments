//Q7. Find the sum of Object Members 
function sumObjectMembers(obj) {
    let sum = 0;
    for(let i in obj){
        sum +=obj[i];
    }
    return sum;
}
console.log(sumObjectMembers({a:1,b:2,c:3}));