

// Có 3 thành phần 

/*
// HTML DOM 

 1. Element: ID, class, tag 
// CSS selector, HTML collection
 2. Attribute 
 3. Text
 */

 // Node 
// ------------------------

// Javascript: Browser | Server (NodeJS)

// Browser: HTML -> DOM -> WEB API

// console.log(document)

// document.write('HELLO GUYS!')
// document.write('HELLO GUYS!')
// document.write('HELLO GUYS!')

var headingNode = document.getElementsByTagName('h1')
var headingNode2 = document.getElementsByTagName('p')
// var headingNode3 = document.querySelector('.box .heading-2')
var headingNode3 = document.querySelector('.box .heading-2:first-child')
var headingNode4 = document.querySelector('.box .heading-2:nth-child(2)')
var headingNodes = document.querySelectorAll('.box .heading-2')
// console.log(headingNode)
// console.log(headingNode2)
// console.log(headingNode3)
// console.log(headingNode4)
console.log(headingNodes)
console.log(headingNodes[0])
console.log(headingNodes[1])

console.log(document.forms)
console.log(document.forms['form-1'])
// console.log(document.forms.form-1)
console.log(document.forms.testForm)
console.log(document.anchors)

var listItemNodes = document.querySelectorAll('.box-1 li')
console.log(listItemNodes)