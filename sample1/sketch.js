
function setup() {
  createCanvas(600,400);
  background(120,0,0);

  noFill();
  stroke(200,130,130);
  strokeWeight(2);
  ellipse(340,220,120,120);
  ellipse(340,220,220,220);
  ellipse(340,220,340,340);
  ellipse(340,220,500,500);

  fill(220,40,30);
           quad(220,120,420,180,520,320,300,260);

  fill(255,100,0);
  quad(220,170,420,190,500,260,280,250);

  fill(255,180,0);
  triangle(210,210,300,250,520,140);

  fill(255,60,0);
  triangle(260,320,410,250,460,40);

  fill(180,0,0);
  triangle(300,80,420,180,390,360);

  stroke(80,0,0);
  strokeWeight(5);
  line(260,230,430,160);
  line(310,260,470,300);
  line(330,200,390,60);
}