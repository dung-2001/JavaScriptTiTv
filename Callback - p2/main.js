// Callback p2 


// 1. Là hàm
// 2. Được truyền qua đối số
// 3. Được gọi lại ( trong hàm nhận đối số)

var courses = [
    'Javascript',
    'PHP',
    'Ruby'
];
var htmls = courses.map(function(courses){
    return `<h2>${courses}</h2>`
})

console.log(htmls.join(''))
// function myFunction(courses) {
//     console.log(courses)
// }

// courses.map()
