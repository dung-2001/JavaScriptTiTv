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

var i = 0

var totalCoin = courses.reduce(function (total,course){
    i++

    // console.log(i,total,course)

    return total + course.coin
},0)  // initial value

console.log(totalCoin)

var numbers = [100,200,220,200,480]

var totalCoin = numbers.reduce(function(total,number){
    return total + number
},0)

console.log(totalCoin)
