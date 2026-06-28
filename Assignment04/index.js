//JavaScript ARRAY

//que-01: find the product
function Find_Prod(arr) {
    let product = 1;
    for (let i = 0; i < arr.length; i++) {
        product *= arr[i];
    }
    return product;
}
console.log(Find_Prod([1, 2, 3, 4, 5]));

//que-02:Find the Sum
function find_Sum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
console.log(find_Sum([1, 2, 3, 4, 5]));

//que-03:  Count Occurrences
function findCount(arr, k) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === k) {
            count++;
        }
    }
    return count;

}
console.log(findCount([3, 3, 1, 2], 3));

//que-04 :Even Odd 
function findEvenOdd(arr) {
    let sum = 0;
    let sums = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            sum += arr[i];
        } else {
            sums += arr[i];
        }
    }
    return sum + " " + sums;
}
console.log(findEvenOdd([1, 2, 3, 4, 5, 6, 7]));

//que-05: Find whether the number is present or not
function Find_Num(arr, N) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === N) {
            return "YES";
        }
    }
    return "NO";
}
console.log(Find_Num([1, 2, 3, 4, 5], 2));

//que-06:Higher Age 
function highAge(arr) {
    let ans = " ";
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= 18) {
            ans += arr[i] + " ";
        }
    }
    return ans;
}
console.log(highAge([6, 11, 23, 3, 45, 72, 68]));

//que-07: Increment the Array Elements 
function Inc_Arr(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        newArr.push(arr[i] + 1);
    }
    return newArr;
}
console.log(Inc_Arr([1, 2, 3, 4, 5]));

//que-08: Pass or Fail 
function isAllPass(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 32) {
            return "NO";
        }
    }
    return "YES";
}
console.log(isAllPass([7, 13, 89, 45, 98, 67, 45, 54]));

//que-09: Unique Color Shirt 
function uniqueShirt(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        let freq = 0;
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                freq++;
            }
        }
        if (freq === 1) {
            count++;
        }
    }
    return count;
}
console.log(uniqueShirt([3,2,4,1,2,3]));

//que-10: Min and Max 
function MinandMax(arr){
    let max = arr[0];
    let min = arr[0];
    for(let i = 0;i<arr.length;i++){
        if(arr[i]>max){
            max = arr[i];
        }else if(arr[i]<min){
            min = arr[i];
        }
    }
    return min + " " + max;
}
console.log(MinandMax([66, 33 ,11 ,44 ,66 ,22 ,77]));