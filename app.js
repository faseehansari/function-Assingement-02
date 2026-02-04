console.log("Hello, world");
console.log("--------------------------");

console.log(' Exercise 1: Price After Discount');

function applyDiscount(price,discount){
    console.log(`Total price = ${price} & Total discount${discount} Net amount = ${price-discount}`);
    console.log("Price After Discount",price - discount);
}
applyDiscount(2500,500)

console.log("--------------------------");

console.log('Exercise 2: Student Passed or Failed');

function checkResult(marks){
    if(marks >= 45){
        console.log(`Congratulations! You passed You get ${marks} marks.`);
    }else{
        console.log(`you Failed ! You get ${marks} marks`);
    }
}
checkResult(60)
checkResult(40)
// checkResult(prompt('Enter your marks'))

console.log("--------------------------");

console.log('Exercise 3: Callback – Order Processing');

function placeOrder(oR){
    console.log("Order placed");
    oR()
}
function orderReady(){
    console.log('Order is Ready');
}

placeOrder(orderReady)

console.log("--------------------------");

console.log('Exercise 4: Callback with Data');

function sendOTP(cb, otp) {
    console.log('Sending OTP');
    // cb();
    // console.log(otp);
    console.log(`${cb()} : ${otp}`);
}

function OTP() {
    // console.log('OTP received');
    return "OTP received"
}

sendOTP(OTP, 1234);

console.log("--------------------------");
console.log('Exercise 5: Call by Value – Wallet Balance');

let balance = 500;

function addMoney(balance) {
    balance = balance + 500;
    return balance;
}

console.log(`Old balance: ${balance}`);

let newBalance = addMoney(balance);

console.log(`Returned balance: ${newBalance}`);

console.log("--------------------------");

console.log('Exercise 6: Call by Reference – Shopping Cart');

let cart =["Jacket", "T-shirt"]
function addItems(cart){
    cart.push("shoes")
}
console.log(`Before " ${cart}`);

addItems(cart)
console.log(`After" ${cart}`);

console.log("--------------------------");
console.log('Exercise 7: Update Object (Call by Reference)');

let user ={
    name: "Faseeh"
}
console.log("Before",user);

function updateName(user){
    user.name = "ali"
}

updateName(user)
console.log("After",user);

console.log("--------------------------");
console.log('Exercise 08 ; Bonus Exercise: Callback + Calculation');

