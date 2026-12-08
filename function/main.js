/*
Các loại function: 
1. Decoration function
2. Expression function 
3. Arrow function 

*/

showMessage()
// showMessage2() expression function ko thể gọi khi chưa đc định nghĩa 

function showMessage(){
    console.log('Declaration function')
}

// Expression function 
// function đặt tên hay ko đều đc 
var showMessage2 = function() {
    console.log('Expression function')
}


// setTimeout(function autologin(){

// });

// var myObject = {
//     myFuncion: function() {

//     }
// }