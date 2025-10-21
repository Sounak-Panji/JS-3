const calculateTotal = (...numbers)=>{
    let sum = 0;
    for(let i=0;i<numbers.length;i++){
        sum+=numbers[i];
    }
    return sum;
};
console.log(calculateTotal(7,3,5,2,5));
