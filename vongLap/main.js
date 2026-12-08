/*
    Vòng lặp – Loop

1. for – Lặp với điều kiện đúng
2. for/in – Lặp qua key của đối tượng
3. for/of – Lặp qua value của đối tượng
4. while – Lặp khi điều kiện đúng
5. do/while – Lặp ít nhất 1 lần sau đó
   lặp khi điều kiện đúng

*/

// for in 
// var myInfo = {
//     name: 'Son Dang',
//     age: 18,
//     address: 'Ha Noi, VN'
// }

// for(var key in myInfo) {
//     // code 
//     console.log(key)
// }

var languages = [
    'Javascript',
    'PHP',
    'Ruby',
    'Java'
];

for (var key in languages) {
    console.log(languages[key]);
}