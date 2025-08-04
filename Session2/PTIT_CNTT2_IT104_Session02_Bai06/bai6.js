function checkEndString(long, short) {
  let str = long.slice(long.length-short.length);
  return str === short;
}
checkEndString("Hello, World!", "Hello");
checkEndString("Hello, World!", "World!");
