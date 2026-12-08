// 1. getElementById
// 2. getElementsByClassName
// 3. getElementsByTagName
// 4. querySelector
// 5. querySelectorAll

// 6. HTML collection

// 7. document.write

var heading = document.querySelector('#heading')

console.log(heading)

// var headings = document.getElementsByTagName('h1')

var headings = document.getElementsByClassName('heading')
console.log(headings)
var headings2 = document.querySelectorAll('.heading')
console.log(headings2)

for(var i = 0 ; i < headings.length;i++) {
    console.log(headings[i])
}

console.log(document.forms[1])


// console.log(headings[1])