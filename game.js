var cvs;
var ctx;
var width = 256;
var height = 256;
var scale = 3;
var game;

var camX = 0;
var camY = 0;

var shootSound;
var hitSound;

var sheet;

function resizeCanvas(){
	sizeScale = 1;
	cvs.width = window.innerWidth;
	cvs.height = window.innerHeight
	ctx.setTransform(sizeScale, 0, 0, sizeScale, 0, 0);

}

window.onload = function(){
	cvs = document.getElementById("cvs");
	cvs.width = width / scale;
	cvs.height = height / scale;
	window.addEventListener("resize", resizeCanvas);
	resizeCanvas();
	ctx = cvs.getContext("2d");
	ctx.scale(scale,scale);
	ctx.imageSmoothingEnabled = false;
	ctx.webkitImageSmoothingEnabled = false

	ctx.save();
	init();
	setInterval(render,30);
}

var level;

function init(){
	level = new Level(0,0);

	sheet = new Image();
	sheet.src = 'spritesheet.png';

	shootSound = document.createElement('audio');
	shootSound.setAttribute('src','shoot.wav');

	hitSound = document.createElement('audio');
	hitSound.setAttribute('src','hit.wav');
}

function update(){
	level.update();

	ctx.translate(camX,camY);
}

function render(){
	update();

	ctx.fillStyle = "black";
	ctx.fillRect(0,0,width * scale,height * scale);

	//draw things here
	level.render();
}

function drawSprite(x,y,xt,yt){
	ctx.drawImage(sheet,xt * 16,yt * 16,16,16,x,y,16,16);
}

var keyDown = {};
var left = 37;
var right = 39
var up = 38;
var down = 40; 
var w = 87;
var a = 65;
var s = 83;
var d = 68;
var x = 88;
var z = 90;

//keyboard
addEventListener('keydown',function(e){
	keyDown[e.keyCode] = true;
	//console.log(e.keyCode);
},false);

addEventListener('keyup',function(e){
	delete keyDown[e.keyCode];
},false);

function rand(low,high){
	return Math.floor(Math.random() * (low-high+1)+high);
}


addEventListener('touchmove',function(e){
	alert("touched moved!");
});