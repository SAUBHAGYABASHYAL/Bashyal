

function add(x, y) {
    return x + y;
}

function sub(x, y) {
    return x - y;
}

function multiply(x, y){
    return x*y;
}

function division(x, y){
    if (y=== 0) throw new Error(`Cannot divide by zero!!`)
    return x / y;
}

module.exports  = { add, sub, multiply, division}