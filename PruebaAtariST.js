let col;
function setup() {
  createCanvas(640,200);
  colorMode(HSB);
  col = color(200,199,0);
}


function draw() {
  let n=0;
  let d=0;
  let x = width;
  let y = height;
  do{
    d++;
    col = color(map(mouseX,0,width,0,360),n*6,map(mouseY,0,height,100,0));
    stroke(col);
    strokeWeight(d*.5);
    n = n+d+1;
    x = x-d-10;
    y = y-d-10;
    line(n,n,n,y);
    line(n,y,x,y);
    line(x,y,x,n);
    line(x,n,n,n);
  }while(n<y-d-10);
}
