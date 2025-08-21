let arr = ['olma','banan','gilos','shaftoli'];

console.log(arr);


alert('Boshlanishida arr uzunligi: 4');

let confirmm = confirm('Sizning arrlaringizdan birini olib tashlamaoqchimisiz..!')

if(confirmm === true) {
    arr.pop(arr);
    console.log(arr);
    alert('Arrning uzunligi: 3')
}
else{
    alert('Arrning uzunligi: 4')
    console.log(arr);
}

