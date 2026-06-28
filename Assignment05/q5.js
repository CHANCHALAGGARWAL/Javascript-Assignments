//Q5. Merge the Objects 
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
let obj1 = {
    name: "Utkarsh",
    id: 129
};

let obj2 = {
    state: "Haryana",
    code: 121009
};

console.log(mergeObjects(obj1, obj2));