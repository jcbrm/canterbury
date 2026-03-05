/* TODO:
    1. Do not modify the main HTML content.  
    
    2. Create a for loop that does the following:
        A. Loop through the numbers 1 to 10.
        B. Choose a random number between 1 and 10, to be used to display the multiplication facts of that number. 
        C. Use string operations to construct an output message in this format: 2 x 1 = 2. Assuming the random number is 2. 
        D. Use the div whose id is 'blackboard' to display the constucted message.  
*/

function loop(){
    let num = Math.random();
    let result;
    let divContent = document.getElementById("blackboard");
    let divs_par = "";
    num = Math.floor(num * 10) + 1;
    
    for(let i=1; i<=10; i++){
        result = num * i;
        divs_par += num + " x " + i + " = " + result + "<br>";
    }
    divContent.innerHTML = "<p>" + divs_par + "</p>";
}

loop();