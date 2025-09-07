// Ejercicio 1: Diferencias entre `var` y `let`
function displayMessage() {
  var message = "Hello World!";
  console.log(message);
  if(true){
    let message = "Hello, JavaScript!";
    console.log(message);
  }
  }
  
  // Llama a la función
  displayMessage();

  // Ejercicio 1: Utilizando Let
function displayMessage() {
  let message = "Hello World!";
  console.log(message);
  let message = "Hello World!";
  console.log(message);
  if(true){
    let message = "Hello, JavaScript!";
    console.log(message);
  }
  }
  
  // Llama a la función
  displayMessage();