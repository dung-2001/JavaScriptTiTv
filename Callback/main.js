// Callback?

// Là hàm (function) được truyền qua đối số
// khi gọi hàm khác

// 1. Là hàm
// 2. Được truyền qua đối số

function myFunction(param) {
    // console.log(param)
    // console.log(typeof(param))
}

function myFunction(param) { // param = myCallback
   param('Học lập trình')    // = myCallback('Học lập trình')
}

function myCallback(value){
    console.log('Value: ',value)

}

// myCallback(123)

myFunction(myCallback);

myFunction(123);
// tương đương với 123() -> lỗi param is not a function 