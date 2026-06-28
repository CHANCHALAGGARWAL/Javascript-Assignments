//Q1. Create a Function 
function completeMe(obj) {
    obj.setter = function() {
        console.log(obj.name);
    };
    obj.setter();
}
const obj = { name: "Utkarsh" };
completeMe(obj);