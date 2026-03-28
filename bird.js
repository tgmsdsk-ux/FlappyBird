let cvs = document.querySelector("#flappybird");
let ctx = cvs.getContext("2d");
let bird = document.createElement('img');
bird.src = 'images/bird.png'
let bg = document.createElement('img');
bg.src = 'images/bg.png'
let pipeUp = document.createElement('img')
pipeUp.src = 'images/pipeUp.png'
let pipeBottom = document.createElement('img')
pipeBottom.src = 'images/pipeBottom.png'
let fg = document.createElement('img')
fg.src = 'images/fg.png'
let pipes_x = [cvs.width, cvs.width + 150]; 
let pipes_y = [0, -100];
let x = 50
let y = 150
let gap = 110
let grav = 0.3
let change = 5
let score = 0
document.addEventListener('click',function(){
    change = 5
}) 
function draw(){
    ctx.drawImage(bg,0,0)
    ctx.drawImage(bird,x,y)
    y = y -change
    change = change - grav
    for (let i = 0; i < pipes_x.length; i++) {
        ctx.drawImage(pipeUp, pipes_x[i], pipes_y[i]);
        ctx.drawImage(pipeBottom, pipes_x[i], pipes_y[i] + pipeUp.height + gap);
        pipes_x[i] = pipes_x[i] - 2;
        if (pipes_x[i] == 50){
            pipes_y.push(Math.floor(Math.random() * pipeUp.height) - pipeUp.height)
            pipes_x.push(pipes_x[pipes_x.length - 1] + 250)
            score++
        }
        if (x + bird.width >= pipes_x[i] && x <= pipes_x[i] + pipeUp.width && (y <= pipes_y[i] + pipeUp.height || y+ bird.height >= pipes_y[i] + pipeUp.height + gap) || y + bird.height >= cvs.height - fg.height) {
            pipes_x = [cvs.width];
            pipes_y = [0];
            score = 0;
            x = 50;
            y = 150;
            change = 5;
        }
    }
    ctx.drawImage(fg,0,cvs.height-fg.height)
    ctx.fillStyle = "#000";
    ctx.font = "24px Verdana";
    ctx.fillText("Счет: " + score, 10, cvs.height - 20);
    requestAnimationFrame(draw)
}
draw()
