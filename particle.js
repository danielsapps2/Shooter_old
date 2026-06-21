function Particle(x,y){
	this.x = x; 
	this.y = y;
	this.speed = 3;
	this.isAlive = true;
	this.xa = rand(-5,5);
	this.ya = rand(-5,5);
	this.alpha = 1;
	this.color = "black"
	this.size = 1;
	this.visible = false;

	this.r = 0;
	this.g = 0;
	this.b = 0;
}
Particle.prototype = new Entity();

Particle.prototype.setColor = function(a){

	
	var r = rand(1,4);
	if (r == 2){
		this.r = 139;
		this.g = 139;
		this.b = 131;
	}
	else{
		this.r = 29;
		this.g = 2;
		this.b = 0;
	}

	this.color = "rgba(" + this.r + "," + this.g + ", " + this.b + ", " + a + ")";
}

Particle.prototype.update = function(){
	if (this.isAlive){
		this.x += rand(-5,5)
		this.y += rand(-5,5);

		this.alpha -= 0.15;
		if (this.alpha <= 0){
			this.isAlive = false;
		}
	}
	this.setColor(this.alpha);
}
Particle.prototype.render = function(){
	if (this.visible){
		ctx.fillStyle = this.color;
		ctx.fillRect(this.x,this.y,this.size,this.size);
	}
}

function Particles(x,y,amount){
	this.x = x;
	this.y = y;

	this.running = false;

	this.parts = new Array();
	for (var i = 0; i < amount; i++){
		var p = new Particle(this.x,this.y);
		p.setColor(255,0,0);
		this.parts.push(p);
	}
}
Particles.prototype = new Entity();

Particles.prototype.update = function(x,y){
	this.x = x;
	this.y = y;

	for (var i = 0; i < this.parts.length; i++){
		if (!this.running){
			this.parts[i].x = this.x;
			this.parts[i].y = this.y;
		}
		else{
			this.parts[i].visible = true;
			this.parts[i].update();
		}
	}
}
Particles.prototype.reset = function(x,y){
	this.running = false;
	for (var i = 0; i < this.parts.length; i++){
		var p = this.parts[i];
		p.isAlive = true;
		p.alpha = 1;
		p.x = x;
		p.y = y;
		p.visible = false;
	}
}
Particles.prototype.render = function(){
	for (var i = 0; i < this.parts.length; i++){
		this.parts[i].render()
	}
}