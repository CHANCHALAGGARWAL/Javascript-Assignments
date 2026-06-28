//Q3. Check whether the Package is Dream Package or not
function checkDreamPackage(obj){
    if(obj.salary > 500000){
        return "Dream";
    }else{
        return "Not Dream";
    }
}
console.log(checkDreamPackage({ salary: 100000 }));