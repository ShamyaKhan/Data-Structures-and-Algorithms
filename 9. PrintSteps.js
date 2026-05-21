function PrintSteps1(n) {
  for (let i = 0; i < n; i++) {
    let stair = "";
    for (let j = 0; j < n; j++) {
      if (j <= i) {
        stair += "#";
      } else {
        stair += " ";
      }
    }
    console.log(stair);
  }
}

function PrintSteps2(n, row = 0, stair = "") {
  if (row === n) {
    return;
  }

  if (stair.length === n) {
    console.log(stair);
    return PrintSteps2(n, row + 1);
  }

  if (stair.length <= row) {
    stair += "#";
  } else {
    stair += " ";
  }

  PrintSteps2(n, row, stair);
}

PrintSteps2(4);
