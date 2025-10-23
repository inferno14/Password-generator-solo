const input1El = document.getElementById("input-1");
const input2El = document.getElementById("input-2");
const input3El = document.getElementById("input-3");
const input4El = document.getElementById("input-4");
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generatePass(){
  input1El.style.backgroundImage = "none";
  input2El.style.backgroundImage = "none";
  input3El.style.backgroundImage = "none";
  input4El.style.backgroundImage = "none";
  input1El.value = "";
  input2El.value = "";
  input3El.value = "";
  input4El.value = "";
  const lengthEl = document.getElementById("passw-length");
  const length = parseInt(lengthEl.value);

  for(let i = 0; i < length; i++){
    let char1 = characters[randomIndex()];
    let char2 = characters[randomIndex()];
    let char3 = characters[randomIndex()];
    let char4 = characters[randomIndex()];

    input1El.value += char1;
    input2El.value += char2;
    input3El.value += char3;
    input4El.value += char4;
  }
}

function randomIndex(){
  const index = Math.floor(Math.random() * characters.length);

  return index;
}
