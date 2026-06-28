//Q4. Check whether the Object has a parameter or not
function hasParameter(obj){
    if(obj.hasParameter>=1){
        return "True";
    }
    else{
        return "False";
    }
}
console.log(hasParameter({hasParameter:1}));