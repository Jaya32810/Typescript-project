type Point = {
  x: number;
  y: number;
};

function printPoint(p: Point): void {
  console.log("x = " + p.x);
  console.log("y = " + p.y);
}

let p1: Point = { x: 5, y: 10 };
printPoint(p1);
