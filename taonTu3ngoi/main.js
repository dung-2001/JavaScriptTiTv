// Toán tử 3 ngôi 

var course = {
    name: 'JavaScript',
    coin: 0
}

if(course.coin > 0 ){
    console.log(`${course.coin} Coins`)
}else{
    console.log('Miễn phí')
}

var result = course.coin > 0 ? `${course.coin} Coins`: `Miễn phí`
console.log(result)

var c = a > 0 ?a:b 
