
//Array metodlari
const arr = [1, 2, 3, 4, 5];

//push- arrayga element qo'shish
arr.push(6);
console.log(arr);

//pop- arraydan ohirgi elementini o'chirish
arr.pop();
console.log(arr);

//unshift - arrayga boshiga element qo'shish
 arr.unshift(0);
 console.log(arr);

//shift- arraydan boshidagi elementini o'chirish
arr.shift();
console.log(arr);

//delete- arraydan elementni o'chirish
delete arr[2];
console.log(arr);

//slice- arraydan elementni kesib olish
const newArr = arr.slice(0, 2);
console.log(newArr);

//splice- arraydan elementni kesib olish va o'zgartirish
arr.splice(1, 2, 'test',true);
console.log(arr);

//join- array elementlarini stringga aylantirish
const str = arr.join('-');
console.log(str);

//concat- arraylarni birlashtirish
const myArr = arr.concat(newArr);

//reverse- array elementlarini teskari tartibda chiqarish
console.log(arr.reverse());

//for -of- array elementlarini aylantirish
for (const item of arr) {
    console.log(item);
}

//forEach- array elementlarini aylantirish
arr.forEach((item, index) => {
    console.log(`${index}: ${item}`);
}); 

//by - array elementlarini saralash
const sortedArr = arr.sort((a, b) => a - b);
console.log(sortedArr);

//map- array elementlarini o'zgartirish
const mappedArr = arr.map(item => item * 2);
console.log(mappedArr);

console.log(y);