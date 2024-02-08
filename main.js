let count = 0;
let fontSize = 20;
const message = [
  "No?",
  "Please?",
  "Ang sakit mo naman",
  "PLEASEEE :(",
  "Ayaw mo ba talaga?",
  "Matampo ako huhu",
  "Okay, sige :(",
  "CHZ, PUMAYAG KA NA PLS",
];

function no() {
  fontSize += 20;
  document.getElementById(
    "yes-btn"
  ).style.cssText = `font-size: ${fontSize}px !important`;
  if (count <= message.length - 1) {
    document.getElementById("no-btn").textContent = message[count];
  } else {
    count = 0;
    document.getElementById("no-btn").textContent = message[count];
  }
  count++;
  console.log(count);
}

function yes() {
  document.getElementById("msg-container").style.cssText =
    "display: none !important";
  document.getElementById("yes-container").style.cssText =
    "display: flex !important";
}
