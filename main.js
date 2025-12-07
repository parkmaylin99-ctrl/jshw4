let arr = [1, 2, 3, 4, 5];
arr.push(6);
console.log(arr);

arr.shift();
console.log(arr);

console.log(
    arr.filter((num) => {
    return num % 2 === 0;    
})
);

console.log(
    arr.map((num) => {
    return num * 5
})
);


arr.filter((num) => {
    return num % 2 === 0;    
});

console.log(
    arr.reduce((prev, cur) => {
    return prev + cur
}, 0) / arr.length
);

console.log(
    arr.sort((a, b) => {
    return a - b;
})
);



let celebs = [
    { name: "2hollis", age: 21 },
    { name: "Jane Remover", age: 22 },
    { name: "Emma Watson", age: 35 },
    { name: "Loly Bahia", age: 23 },
    { name: "Taylor Russell", age: 31 },
    { name: "Alex Damie", age: 34 },
    { name: "Xaviersobased", age: 22 },
    { name: "Nettspend", age: 18 },
    { name: "Ecco2k", age: 31 },
    { name: "Yung Lean", age: 29 }
];

celebs.forEach((elem) => {
    console.log(elem.name);
});

console.log(
    celebs.map((element) => {
    return element.name + " is " + element.age + " years old.";
})
);

console.log(celebs.sort((a, b) => {
    return a.age - b.age;
})[0]);

console.log(celebs.sort((a, b) => {
    return b.age - a.age;
})[0]);

console.log(
    celebs.sort((a, b) => {
    return b.age - a.age;})[0].age - celebs.sort((a, b) => {
    return a.age - b.age;})[0].age
)

console.log(
    celebs.some((elem) => {
    return elem.age < 18;
})
);

console.log(
    celebs.filter((element) => {
    return element.age > 20;
})
);
