function Palindrome1(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

function Palindrome2(str) {
  return str.split("").every((char, idx) => {
    return char === str[str.length - idx - 1];
  });
}
