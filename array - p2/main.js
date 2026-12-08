/*
 Array methods: 
 forEach()
 every()
 some()
 find()
 filter()
 map()
 reduce()

 */
var courses = [
    {
        id: 1,
        name: 'Javascript',
        coin: 0,
       
    },
    {
        id: 2,
        name: 'HTML, CSS',
        coin: 100,
         
    },
    {
        id: 3,
        name: 'Ruby',
        coin: 300
    },
    {
        id: 4,
        name: 'PHP',
        coin: 0
    },
    {
        id: 5,
        name: 'ReactJS',
        coin: 0
    },
    {
        id: 6,
        name: 'Ruby',
        coin: 800
    },
    {
        id: 7,
        name: 'Ruby',
        coin: 0
    }
    
]

// courses.forEach(function(courses,index){
//     console.log(index,courses)

// }); // callback

// var isFree = courses.every(function(courses,index){
//     console.log(index)
//     return courses.coin === 0;

// })

// var isFree = courses.some(function(courses,index){
//     console.log(index)
//     return courses.coin === 0;

// })
// console.log(isFree)

// var course = courses.find(function(course,index){
//     return course.name === 'Ruby'
// })

// console.log(course)

// var listCourses = courses.filter(function(course,index){
//     return course.name === 'Ruby'
// })

// console.log(listCourses)

// function courseHandler(course,index, originArray) {
//     // console.log(course)
//     // return {
//     //     id: course.id,
//     //     name: `Khoa hoc: ${course.name}`,
//     //     coin: course.coin,
//     //     coinText: `Gia: ${course.coin}`,
//     //     index: index,
//     //     originArray: originArray,
//     // };

//     return `<h2>${course.name}<h2>`;
// }


//  var newCourses = courses.map(courseHandler)

//  console.log(newCourses.join(''))

// 1. Dễ hiểu
// 2. Ngắn gọn
// 3. Hiệu năng 


// Biến lưu trữ
// Thực hiện việc lưu trữ
// var totalCoin = 0;

// // Lặp qua các phần tử 
// for (var course of courses) {

    
//     totalCoin += course.coin;
// }

// console.log(totalCoin)

// Biến lưu trữ
// Thực hiện việc lưu trữ


// var i = 0

// function coinHandler(accumulator, currentValue, currentIndex, originArray){
//     i++

//     var total = accumulator + currentValue.coin 

//     console.table({
//         'Lượt chạy: ': i,
//         'Biến tích trữ: ': accumulator,
//         'Giá khóa học: ': currentValue.coin,
//         'Tích trữ được: ':total
//     })
//     // console.log(currentValue)

//     return total
// }



// var totalCoin = courses.reduce(function (accumulator,currentValue){
//     return accumulator + currentValue.coin
// }, 0)  // initial value

// console.log(totalCoin)

// Flat - "Làm phẳng " mảng từ Depth array - "Mảng sâu"
// var depthArray = [1,2,[3,4],5,6,[7,8,9]];

// var flatArray = depthArray.reduce(function(flatOuput,depthItem){
//     return flatOuput.concat(depthItem)
// },[])

// console.log(flatArray)

var topics = [
    {
        topic: "Front-end",
        courses: [
            {
                id: 1,
                title: "HTML, CSS"
            },
            {
                id: 2,
                title: "Javascript"
            },
            {
                topic: "Back-end",
                courses: [
                    {
                        id: 1,
                        title: "PHP"
                    },
                    {
                        id: 2,
                        title: "NodeJS"
                    }
                ]
            },
        ]
    }
]

var newCourses = topics.reduce(function(courses,topic){
    return courses.concat(topic.courses)
},[])

console.log(newCourses)

var htmls = newCourses.map(function(course){
    return `
    <div>
        <h2>${course.title}</h2>
        <p>ID: ${course.id}</p>
    </div>
    `;
}) 

console.log(htmls.join(''))