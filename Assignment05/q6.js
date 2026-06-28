//Q6. Object Multiplyer
function multiply(obj,N){
    obj.id *= N;
    obj.houseno *= N;
    return obj;
}
let obj ={
    id: 12,
    houseno : 146
};
console.log(multiply(obj,2));