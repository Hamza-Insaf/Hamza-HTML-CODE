let magicWord = "javascript";
console.log(magicWord);
console.log(magicWord.toUpperCase());
console.log(magicWord.toLowerCase());
console.log(magicWord.length);
let sentence = "I love cats";
let newSentence = sentence.replace("cats", "dogs");
console.log(newSentence);

//loops
for (let i = 1; i <= 5; i++) {
console.log(i);
}

//while loop
let number = 1;
while (number <= 5) {
console.log(number);
number++;

}
//switch
let choice = 100;
console.log("Your choice is:", choice);
switch (choice) {

case 1:

    console.log("You selected Pizza!");
    break;
case 2:
    console.log("You selected Burger!");
    break;
    case 3:
    console.log("You selected Ice Cream!");
    break;
default:
    console.log("Sorry! Invalid choice.");
}