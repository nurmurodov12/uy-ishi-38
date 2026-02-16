// stringa oid
// 1-masala
// const n = 26
// let count = 64
// for (let i = 1; i <= n; i++) {
//     count++
//     console.log(String.fromCharCode(count));
// }

// 2-masala
// const belgi = "S"
// const tekshirsh = belgi.charCodeAt()
// if (tekshirsh >= 48 && tekshirsh <= 57) {
//     console.log("digit");
// } else if (tekshirsh >= 65 && tekshirsh <= 90) {
//     console.log("lotin");

// } else if (tekshirsh && tekshirsh <= 122) {
//     console.log("lotin");

// } else {
//     console.log(0);

// }

// 3-masala
// const satr = "Salom"
// const first = satr[0]
// const oxirgi = satr[satr.length - 1]
// console.log(first.charCodeAt());
// console.log(oxirgi.charCodeAt());

// 4-masala
// const n = 6
// const satr = "A"
// const res = satr.repeat(n)
// console.log(res);

// 5-masala
// const satr = "salom dunyo"
// const arr = satr.split("")
// let res = arr.reverse()
// const arrStr = res.join("")
// console.log(arrStr);

// 6-masala
// const satr = "salom"
// const res = (N) => satr.split("").join("*".repeat(N))

// const result = res(4)
// console.log(result);

// 7-masala
// const satr = 'salom'
// let counter = 0
// for (let i of satr) {
//     !isNaN(i) ? counter++ : counter

// }
// console.log(counter);

// 8-masala


// 9-masala
// const satr = "Salom DUNYO123!"
// console.log(satr.toLowerCase());

// 10-masala
// const satr = "Salom DUNYO123!"
// let natija = ""
// for (let i of satr) {
//     if (i >= "A" && i <= "Z") {
//         natija += i.toLowerCase()
//     }else if (i >= "a" && i <= "z") {
//         natija += i.toUpperCase()
//     } else {
//         natija += i
//     }
// } 
// console.log(natija);

// array masala
// 1-masala
// const getLevel2 = (n) => {
//     let arr = []
//     let sum = 1
//     for (let i = 1; i <= n; i++) {
//         sum = sum * 2
//         arr.push(sum)
//     }
//     console.log(arr);   
// }
// getLevel2(5)

// 2-masala
// function createArray(n, A, B) {
//     let arr = []
//     arr[0] = A
//     arr[1] = B

//     for (let i = 2; i < n; i++) {
//         let sum = 0

//         for (let j = 0; j < i; j++) {
//             sum += arr[j]
//         }
//         arr[i] = sum
//     }
//     return arr
// }
// const res = createArray(5, 2, 3)
// console.log(res);


// 3-masala
// const arr = [4, 5, 7, 8, 6, 9]
// let newarr = []
// let count = 0
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 !== 0){
//         newarr.push(arr[i])
//         count++
//     }  
// }
// console.log(newarr, count, "marta");

// // 5-masala
// const arr = [4, 5, 7, 8, 6, 9]
// let juft = []
// let toq = []
// for (let i = arr.length - 2; i >= 0; i -= 2) {
//     juft.push(arr[i])
// }
// for (let i = 1; i < arr.length; i += 2) {
//     toq.push(arr[i])
// }
// console.log(...juft,...toq);

// 9-masala
// const arr = [4, 5, 7, 8, 6, 9]
// let juft = []
// let toq = []
// for (let i = arr.length - 2; i >= 0; i -= 2) {
//     juft.push(arr[i])

// }
// for (let i = 1; i < arr.length; i += 2) {
//     toq.push(arr[i]);

// }
// console.log(...toq,...juft)


// 12-masala
// const arr = [10, false, "", "Abdulaziz", null]
// const truthy = arr.filter((val) => {
//     return val
// })
// const falsy = arr.filter((val) => {
//     return !val
// })
// console.log(truthy);
// console.log(falsy);

// 14-masala
// const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const juft = []
// for (let i of num) {
//     if (i % 2 !== 0) {
//         juft.push(i)
//     }
// }
// console.log(Math.max(...juft));

// 17-masala
// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1]
// let maxSum = arr[0] + arr[1]
// let maxIndex = [arr[0], arr[1]]

// for (let i = 0; i < arr.length; i++) {
//     let sum = 0
//     sum = arr[i] + arr[i + 1]

//     if (sum > maxSum) {
//         maxSum = sum
//         maxIndex = [arr[i], arr[i + 1]]
//     }
// }
// console.log(maxIndex);

// 18-masala
// const arr = [1, 2, 2, 4, 5, 6, 7, 8, 9, 1]

// for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//         if (arr[i] === arr[j]) {
//             console.log("topildi", i, j);
//         }
//     }
// }

// let arr = [3, 7, 2, 8, 5]
// let sum  = 0
// for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//         sum = arr[i] + arr[j]
//         if (sum === 10) { 
//           console.log(sum);
//         }
//     }
// }

// 29-masala
// const arr = [1, 5, 6, 1, 5, 7, 2]
// const arr2 = []
// for (let i of arr) {
//     if (arr.indexOf(i) === arr.lastIndexOf(i)) {
//         arr2.push(i)
//     }
// }
// console.log(arr2);


// array methodlar
// 1-masala
// 
// const students = [
//     { name: "Quincy", percent: 96 },
//     { name: "Jason", percent: 84 },
//     { name: "Alexis", percent: 100 },
//     { name: "Sam", percent: 65 },
//     { name: "Katie", percent: 90 },
//     { name: "Anna", percent: 75 },
//     { name: "Temur", percent: 34 },
// ];
// function getNamesByGrade(student, grade) {

//     const maps = students.map((val) => {
//         if (val.percent >= 85 && val.percent <= 100) {
//             return { ...val, grade: 5 }
//         } else if (val.percent >= 70 && val.percent <= 85) {
//             return { ...val, grade: 4 }
//         } else if (val.percent >= 60 && val.percent <= 70) {
//             return { ...val, grade: 3 }
//         } else {
//             return { ...val, grade: 2 }
//         }
//     })

//     const filter = maps.filter((val) => {
//         return val.grade == grade
//     })

//     const map2 = filter.map((val) => {
//         return val.name
//     })
//     console.log(map2);
// }
// const res = getNamesByGrade(students, 4)

// 3-masala
// let arr = [1, 2, 3, 4, 5]
// const res = arr.map((val) => {
//     return val ** 2
// })
// console.log(res);

// 3-masala
// const arr = ['dog', "dog",'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit']
// const res = arr.reduce((acc, val) => {
//     if (acc[val]) {
//         acc[val] += 1
//     } else {
//         acc[val] = 1
//     }
//     return acc
// }, {})
// console.log(res);

// const words = ['apple', 'banana', 'kiwi', 'pear', 'plum'];
// const res = words.reduce((acc, val) => {
//     acc[val] = val.length
//     return acc
// }, {})
// console.log(res);

// 4-masala
// const arr = [ 1, -4, 12, 0, -3, 29, -150]
// const res = arr.filter((val) => {
//     return val >= 0
// })


// 5-masala
// const text = 'George Raymond Richard Martin'
// const arr = text.split(" ")
// const map = arr.map((val) => {
//     return val.at(0)
// })
// const join = map.join("")
// console.log(join);

// 6-masala
// const arr = [
//     { name: 'John', age: 13 },
//     { name: 'Mark', age: 56 },
//     { name: 'Rachel', age: 45 },
//     { name: 'Nate', age: 67 },
//     { name: 'Jeniffer', age: 65 }
// ]
// const sort = arr.sort((a, b) => {
//     return a.age - b.age
// })

// console.log( sort[sort.length - 1].age - sort[0].age);

// 7-masala
// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const juft = arr.filter((val) => {
//     return val % 2 == 0
// })

// const toq = arr.filter((val) => {
//     return val % 2 !== 0
// })
// console.log(juft, "juft");
// console.log(toq, "toq");

// 16-masala
// const satr = 'salomdun'
// const arr = satr.split("")
// const res = arr.every((val) => {
//     return /[a-zA-Z]/.test(val)
// })
// console.log(res ? "faqat harflar" : "boshqalari ham bor");

// 17-masala
// const arr = [false, 1, 10, "", null, "abdulaziz", 1.13, 0]
// const truthyArr = arr.filter((val) => {
//     return val
// })
// const falsyArr = arr.filter((val) => {
//     return !val
// })
// const truthy = {
//     truthy: [...truthyArr]
// }
// const falsy = {
//     falsy: [...falsyArr]
// }
// console.log(truthy, falsy);

// 20-masala
// const obj = {a: 2, b: 5, c: 7, ferka: 1}
// const arrObj = Object.entries(obj)
// const map = arrObj.map((val) => {
//     return val.join("")
// })
// console.log(map);
