function PrintPyramid1(n) {
  let midpoint = Math.floor((2 * n - 1) / 2);
  for (let i = 0; i < n; i++) {
    let string = "";
    for (let j = 0; j < 2 * n - 1; j++) {
      if (midpoint - i <= j || midpoint + i <= j) {
        string += "#";
      } else {
        string += " ";
      }
    }
    console.log(string);
  }
}

function PrintPyramid2(n, row = 0, string = "") {
  if (row === n) {
    return;
  }

  if (string.length === 2 * n - 1) {
    console.log(string);
    return PrintPyramid2(n, row + 1);
  }

  const midpoint = Math.floor((2 * n - 1) / 2);
  let add;

  if (midpoint - row <= string.length && midpoint + row >= string.length) {
    add = "#";
  } else {
    add = " ";
  }

  PrintPyramid2(n, row, string + add);
}

PrintPyramid2(4);
