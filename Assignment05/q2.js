// Q2. Delete a Parameter 
function deleteParam(obj) {
    delete obj.rollno;
    return obj;
}
let obj = {
    name: "Utkarsh",
    rollno: 129
};
obj = deleteParam(obj);
console.log(!obj.hasOwnProperty("rollno"));