// using Array.Prototype.reverse()
function StringReversal1(str) {
  return str.split("").reverse().join("");
}

// using for loop
function StringReversal2(str) {
  let reversed = "";
  for (let char of str) {
    reversed = char + reversed;
  }
  return reversed;
}

// using reduce
function StringReversal3(str) {
  return str.split("").reduce((rev, char) => char + rev, "");
}
