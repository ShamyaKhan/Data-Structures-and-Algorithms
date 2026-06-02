function FindVowels1(string) {
  let num = 0;
  const vowels = ["a", "e", "i", "o", "u"];
  for (let char of string.toLowerCase()) {
    if (vowels.includes(char)) {
      num += 1;
    }
  }
  return num;
}

function FindVowels2(string) {
  const matches = string.match(/[aeiou]/gi) || [];
  return matches.length;
}

console.log(FindVowels2("HH"));
