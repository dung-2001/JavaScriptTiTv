// For/of loop

// var languages = [
//     'Javascript',
//     'PHP',
//     'Java'
// ];

// var languages =  'Javascript'

var myInfo = {
    name: 'Son Dang',
    age: 18
} 

console.log(Object.keys(myInfo))

for(var value of Object.values(myInfo)) {
    console.log(myInfo[value])
}


// for(var value of Object.keys(myInfo)) {
//     console.log(myInfo[value])
// }

// for (var value of myInfo) {
//     console.log(value);
// } ko thể dùng for of với object 
