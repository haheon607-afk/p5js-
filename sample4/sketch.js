let face = 224;

function setup(){
  createCanvas(600,400);
  colorMode(RGB);
}

function draw(){

  // 배경 색상 변화
  let bgR = 255 + sin(frameCount * 0.01) * 10;
  let bgG = 204 + sin(frameCount * 0.02) * 20;
  let bgB = 213 + cos(frameCount * 0.01) * 15;

  background(bgR, bgG, bgB);

  // 피부색 변화
  let skinColor = 224 + sin(frameCount * 0.03) * 20;

  // 얼굴 미세 움직임
  let faceMove = sin(frameCount * 0.05) * 5;

  // 눈동자 크기 변화
  let eyeSize = 27 + sin(frameCount * 0.1) * 5;

  // 입 크기 변화
  let mouthMove = sin(frameCount * 0.08) * 10;

  if (keyIsPressed) {
    if (keyCode === UP_ARROW) {
      face += 5;
    }
    if (keyCode === DOWN_ARROW) {
      face -= 5;
    }
  }

  noStroke();

  // 귀
  fill(241, skinColor-30, 125);
  rect(160 + faceMove,180,20,70);
  rect(420 + faceMove,180,20,70);

  // 얼굴
  fill(255, skinColor, 189);

  ellipse(300 + faceMove,240,200,300);

  triangle(300 + faceMove,390,410 + faceMove,349,300 + faceMove,240);
  triangle(300 + faceMove,390,190 + faceMove,349,300 + faceMove,240);

  quad(300 + faceMove,349,410 + faceMove,349,430 + faceMove,240,300 + faceMove,240);
  quad(300 + faceMove,349,190 + faceMove,349,170 + faceMove,240,300 + faceMove,240);

  quad(300 + faceMove,240,430 + faceMove,240,420 + faceMove,140,300 + faceMove,140);
  quad(300 + faceMove,240,170 + faceMove,240,180 + faceMove,140,300 + faceMove,140);

  // 머리카락
  fill(0);

  ellipse(250 + faceMove,90,200,100);
  ellipse(390 + faceMove,90,120,100);

  ellipse(260 + faceMove,80,200,100);
  ellipse(380 + faceMove,80,120,100);

  ellipse(270 + faceMove,70,200,100);
  ellipse(370 + faceMove,70,120,100);

  ellipse(280 + faceMove,60,200,100);
  ellipse(360 + faceMove,60,120,100);

  ellipse(290 + faceMove,50,200,100);
  ellipse(350 + faceMove,50,120,100);

  triangle(150 + faceMove,100,200 + faceMove,100,175 + faceMove,220);
  triangle(450 + faceMove,100,400 + faceMove,100,425 + faceMove,220);

  // 눈썹
  triangle(360 + faceMove,160,395 + faceMove,160,365 + faceMove,145);
  quad(360 + faceMove,160,365 + faceMove,145,330 + faceMove,150,325 + faceMove,160);

  triangle(240 + faceMove,160,205 + faceMove,160,235 + faceMove,145);
  quad(240 + faceMove,160,235 + faceMove,145,270 + faceMove,150,275 + faceMove,160);

  // 콧구멍
  triangle(315 + faceMove,260,325 + faceMove,260,319 + faceMove,250);
  triangle(285 + faceMove,260,275 + faceMove,260,281 + faceMove,250);

  // 코
  noFill();
  stroke(80,60,50);
  strokeWeight(2);

  bezier(280 + faceMove,180, 290 + faceMove,190, 285 + faceMove,190, 280 + faceMove,240);
  bezier(320 + faceMove,180, 310 + faceMove,190, 315 + faceMove,190, 320 + faceMove,240);

  bezier(280 + faceMove,240, 270 + faceMove,245, 265 + faceMove,255, 275 + faceMove,260);
  bezier(320 + faceMove,240, 330 + faceMove,245, 335 + faceMove,255, 325 + faceMove,260);

  // 왼쪽 눈
  noFill();

  bezier(212 + faceMove,207, 227 + faceMove,220, 257 + faceMove,220, 272 + faceMove,203);
  bezier(212 + faceMove,199, 227 + faceMove,176, 257 + faceMove,176, 272 + faceMove,203);

  fill(255);

  bezier(212 + faceMove,203, 227 + faceMove,178, 257 + faceMove,178, 272 + faceMove,203);
  bezier(212 + faceMove,203, 227 + faceMove,218, 257 + faceMove,218, 272 + faceMove,203);

  // 오른쪽 눈
  noFill();

  bezier(388 + faceMove,207, 373 + faceMove,220, 343 + faceMove,220, 328 + faceMove,203);
  bezier(388 + faceMove,199, 373 + faceMove,176, 343 + faceMove,176, 328 + faceMove,203);

  fill(255);

  bezier(388 + faceMove,203, 373 + faceMove,178, 343 + faceMove,178, 328 + faceMove,203);
  bezier(388 + faceMove,203, 373 + faceMove,218, 343 + faceMove,218, 328 + faceMove,203);

  // 눈동자 크기 변화
  fill(0);
  noStroke();

  ellipse(352 + faceMove,200,eyeSize,eyeSize);
  ellipse(248 + faceMove,200,eyeSize,eyeSize);

  // 입 움직임
  strokeWeight(2);

  fill(180, 70, 60);
  stroke(170, 70, 80);

  bezier(
    270 + faceMove,310,
    285 + faceMove,285 - mouthMove,
    315 + faceMove,285 - mouthMove,
    330 + faceMove,310
  );

  bezier(
    270 + faceMove,310,
    285 + faceMove,325 + mouthMove,
    315 + faceMove,325 + mouthMove,
    330 + faceMove,310
  );

  // 점
  noFill();
  strokeWeight(5);
  stroke(0);

  point(340 + faceMove,260);
  point(360 + faceMove,245);
  point(180 + faceMove,230);
}

function keyPressed()  {

  if (key === 's') {
    saveGif('mySketch', 10);
  }
}