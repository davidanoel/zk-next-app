template Square() {
    // private input
    signal private input x;

    // public output
    signal output y;

    // constraint: y == x * x
    y <== x * x;
}

component main = Square();
