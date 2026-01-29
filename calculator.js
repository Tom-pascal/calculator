console.log("helloworld ");

let screen = document.getElementById("calcscreen");

//screen.value = `hello bro`

function appendtocalcscreen(input) {
  screen.value += `${input}`;
  screen.scrollLeft = screen.scrollWidth;
}

function Clear() {
  screen.value = "";
}
function showanswer() {
  try {
    screen.value = eval(screen.value);
  } catch (error) {
    screen.value = `Math Error`;
  }
}
function del() {
  screen.value = `${screen.value.slice(0, -1)}`;
}
