// & ## 3 - Instructions:
// - Account Creation and Management:
//     + Allow the user, via prompts, to choose between signing up, logging in, or changing the password.
//     + If the user only writes "exit," they exit the current process, and the choice question is asked again.
 alert("HELLO ! THE IS BANK ACCOUNT ")
let via = prompt("what do you want? signing up, logging in, or changing the password")
console.log(via);
if (via == "exit") {
    prompt("signing up, logging in, or changing the password ,or exit")
}else if (via == "signing up") {
    alert("welcome")
}else{
    alert("❗ERROR❗")
}
while (true) {
    let n = prompt("kteb smitek kamla :")
    if (n == '') {
       alert("rak khlitiha khawya!")
    }else if (n == ' ') {
        alert("darti fiha espace")
    }else if (n != n.charAt(0).toUpperCase(0)) {
        alert("khassa l7rf lawal ikon kbir")
    }else if (n != n.slice(1).toLowerCase()) {
        alert("khassa lkmala tkon sghiraa")
    }else if (n.length<5) {
        alert("makhshach tkon sgher mn 5 tl7orof")
    // }else if (n.match(/\d/g) || (/^[a-zA-Z0-9].*[a-zA-Z0-9]$/i.test(n))) {
        alert("makhasshach tkon fiha special characters")
}
console.log(n);

break
}
while (true) {
    let e = prompt("kteb email dyalk :")
    if (e == '') {
       alert("rak khlitiha khawya!")
    }else if (e == ' ') {
        alert("darti fiha espace")
}else if (e != e.toLowerCase()) {
    alert("khass l7orof ikono sghar")
}else if (e.length<10) {
        alert("makhshach tkon sgher mn 10 tl7orof")
// }else if ((/^[a-zA-Z0-9].*[a-zA-Z0-9]$/e.test(e)) || !e.includes("@") ) {
    alert("rah mafihach @")
}
console.log(e);

break
}
while (true) {
    let a = prompt("kteb age dyalk :")
    if (a == '') {
       alert("kteb age ")
    }else if (a == ' ') {
        alert("mymknch ikon fih space")
}else if (!a.match(/\d/g)) {
    alert("khassek tktb gir l2ar9am")
}else if (e > 0 || e.length > 3) {
    alert("maymknch !!")
}
console.log(a);

break
}
while (true) {
    let p = prompt("kteb password dyalek :")
    if (p == '') {
       alert("rak khlitiha khawya!")
}else if (p == ' ') {
    alert("maymknch lpassword ikon fih space")
}else if (p.length <= 8) {
    alert9("makhasch password ikon sgher mn 8 characters")
}
break
}
if (via == "log in") {
    alert("mar7ba bik f log in")
}else{
    alert("❗ERROR❗")
}
while (true) {
    let email = prompt("kteb dak email")
    if (e == email) {
        alert("mar7baaa bik")
    }else{
        alert ("had l email mkaynch")
    }
    break
}
if (via == "log in") {
    alert("mar7ba bik f log in")
}else{
    alert("❗ERROR❗")
}
while (true) {
    let password = prompt("kteb dak password")
    if (p == password) {
        alert("mar7baaa bik")
    }else{
        alert ("had l password dyalk mkaynch")
    }
    break
}



//         * If the user chooses to sign up, here are the details they must enter:
//      ~       # Name (Full):
//             - Check for leading or trailing spaces.
//             - The first letter should be capitalized.
//             - After each space, the first letter should remain capitalized.
//             - Check that all other characters are in lowercase.
//             - Do not save the Name if it has less than 5 characters (excluding spaces).
//             - Do not save the Name if it contains numbers, "@", or similar special characters.

//  ~           # Email:
//             - Check for leading or trailing spaces.
//             - Convert all letters to lowercase.
//             - Do not save the Email if it has spaces in the middle.
//             - Do not save the Email if it has fewer than 10 characters (excluding spaces).
//             - Do not save the Email if it does not contain exactly one "@" symbol.
//             - Ensure the email is unique.

//  ~           # Age:
//             - Check for leading, trailing, or middle spaces.
//             - Verify that only digits are entered.
//             - Do not save the Age if it has 0 characters, or if it has 3 characters or more.

//  ~           # Password:
//             - Check for leading or trailing spaces.
//             - Do not save the Password if it has spaces in the middle.
//             - Require at least one special character from the set: ["@", "#", "-", "+", "*", "/"].
//             - Require at least 7 characters to confirm the password.

//             # Password_confirmed:
//             - The user must re-enter their exact password; otherwise, they are blocked.

//         * If the user chooses to log in, here are the details they must enter:
//             # Email:
//             - Check if the email exists in our Database.
            
//             # Password:
//             - Check if the entered password is associated with the previously entered email.

//         * If the user chooses to change the password:
//             - They must enter their existing Email in the Database.

//         * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:
//             # Logout:
//             - If the user chooses this option, they are logged out and offered the option, as at the beginning, to sign up, log in, or change the password.
            
//             # Withdraw Money:
//             - If the user chooses this option, they can withdraw an amount from their bank (not exceeding the available amount).
            
//             # Deposit Money:
//             - If the user chooses this option, they can deposit the desired amount (not exceeding 1000 dirhams).
            
//             # Take a Loan:
//             - If the user chooses this option, they can take a loan up to 20% of what they already have.
//             - They receive an additional 20%, but lose 10% with each login until reaching the amount of their loan.
            
//             # Invest:
//             - If the user chooses this option, they can invest any amount in the bank.
//             - Upon the next login, they will receive 20% of their investment each time until reaching 120% (earning 20% on each investment).
            
//             # History:
//             - Ability to view the entire transaction history.