function hollowDiamond(n) {
  if (n <= 0) return;

  // Upper half
  for (let i = 1; i <= n; i++) {
    let spaces = " ".repeat(n - i);

    if (i === 1) {
      console.log(spaces + "*");
    } else {
      let innerSpaces = " ".repeat(2 * i - 3);
      console.log(spaces + "*" + innerSpaces + "*");
    }
  }

  // Lower half
  for (let i = n - 1; i >= 1; i--) {
    let spaces = " ".repeat(n - i);

    if (i === 1) {
      console.log(spaces + "*");
    } else {
      let innerSpaces = " ".repeat(2 * i - 3);
      console.log(spaces + "*" + innerSpaces + "*");
    }
  }
}

hollowDiamond(5);
