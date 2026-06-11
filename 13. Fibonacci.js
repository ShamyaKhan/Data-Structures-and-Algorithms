function Fibonacci1(n) {
  const result = [0, 1];
  for (let i = 2; i <= n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result[n];
}

function Fibonacci2(n) {
  // Exponential time complexity
  // The function is called many times with identical arguments
  if (n < 2) {
    return n;
  }
  return Fib(n - 1) + Fib(n - 2);
}

function Memoize(fn) {
  const cache = {};
  return function (...args) {
    if (cache[args]) {
      return cache[args];
    }
    const result = fn.apply(this, args);
    cache[args] = result;
    return result;
  };
}

const Fib = Memoize(Fibonacci2);

// function.apply(thisArg, argsArray);

console.log(Fib(5));
