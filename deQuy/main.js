// var array = ['a','b','c','a','b','c']

// // console.log(new Set([1,2,3,1,2,3,1,2,3]))

// console.log([...(new Set(array))])

// 1. Xác định điểm dừng 
// 2. Logic handle 


// function deQuy() {
//     deQuy()
// }

// deQuy()

// A -> Loop -> CPU 
// A -> De quy -> RAM 

// function deQuy(num) {
//         if (num < 0) {
//                 // dung 
//                 // ...
//                 return; 
//         }
//  }

//  deQuy(10)

// function countDown(num) {
//     if (num > 0) {
//         console.log(num)
//         return countDown(num - 1)
//     }
//     return num
// }

// countDown(5)

var array = ['JavaScript','PHP','Ruby']


function loop (start,end,cb) {
    if (start <= end ) {
        cb(start)
         return loop(start+1,end,cb)   
    }
}

loop(0,array.length-1,function(index) {
    // console.log('index: ',index)
    console.log(array[index])
})
