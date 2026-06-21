function Player(x,y){
	this.x = x;
	this.y = y;
	this.dir = 0;

	this.speed = 2;
	this.bullets = new Array();
	this.bulletMax = 10;
	this.moveDir = 2;

	this.shootTimerLen = 2;
	this.shootTimer = 0;

	this.shooting = false;

	this.moveTimerLen = 0.5;
	this.moveTimer = this.moveTimerLen;
	this.walking = false;

	this.shake = false;
	this.shakeTimeLen = 1.5;
	this.shakeTime = this.shakeTimeLen;

	for (var i = 0; i < this.bulletMax; i++){
		this.bullets[i] = new Bullet();
	}
}
Player.prototype = new Entity();

Player.prototype.update = function(){
	this.xa = 0;
	this.ya = 0;
	
	this.walking = false;
	//shoot
	if (keyDown[left] && !this.shooting){
		ctx.save();
		this.shooting = true;
		this.shake = true;
		this.dir = 3;
		this.moveDir = 3;
		shootSound.currentTime=0;
		shootSound.play();
		this.shootBullet();
	}
	if (keyDown[right] && !this.shooting){
		ctx.save();
		this.shooting = true;
		this.dir = 1;
		this.moveDir = 1;
		this.shake = true;
		shootSound.currentTime=0;
		shootSound.play();
		this.shootBullet();
	}
	if (keyDown[up] && !this.shooting){
		ctx.save();
		this.shooting = true;
		this.shake = true;
		this.dir = 0;
		this.moveDir = 0;
		shootSound.currentTime=0;
		shootSound.play();
		this.shootBullet();
	}
	if (keyDown[down] && !this.shooting){
		ctx.save();
		this.shooting = true;
		this.moveDir = 2;
		this.dir = 2;
		this.shake = true;
		shootSound.currentTime=0;
		shootSound.play();
		this.shootBullet();
	}

	//SHAKY CAM!
	if (this.shake){
		if (this.shakeTime >= 0){
			this.shakeTime -= 0.5;
			var amount = 3;
			camX = rand(-amount,amount);
			camY = rand(-amount,amount);

			if (this.shakeTime <= 0){
				camX = 0;
				camY = 0;
				this.shake = false;
				this.shakeTime = this.shakeTimeLen;
				ctx.restore();
			}
		}
	}

	//update bullets
	for (var i = 0; i < this.bulletMax; i++){
		this.bullets[i].update();
	}

	//stop from shooting a bunch
	if (!keyDown[down] && !keyDown[up] && !keyDown[left] && !keyDown[right]){
		this.shooting = false;
	}

	//move
	if (keyDown[a]){
		this.xa = -this.speed;
		this.moveDir = 3;
		this.walking = true;
	}
	if (keyDown[d]){
		this.xa = this.speed;
		this.moveDir = 1;
		this.walking = true;
	}
	if (keyDown[w]){
		this.ya = -this.speed;
		this.moveDir = 0;
		this.walking = true;
	}
	if (keyDown[s]){
		this.ya = this.speed;
		this.moveDir = 2;
		this.walking = true;
	}

	//collide and stuff
	this.checkMove();
}
Player.prototype.shootBullet = function(){
	for (var i = 0; i < this.bulletMax; i++){
		if (!this.bullets[i].isAlive){
			this.bullets[i].isAlive = true;
			this.bullets[i].shoot(this.x + (this.size / 2), this.y + (this.size / 2),this.dir);
			break;
		}
	}
}
Player.prototype.checkMove = function(){

	for (var i = 0; i < level.tiles.length; i++){
		var e = level.tiles[i];

		this.collide(e);
	}

	this.x += this.xa;
	this.y += this.ya;
}
Player.prototype.walk = function(){
	if (this.moveTimer <= this.moveTimerLen){
		this.moveTimer -= 0.08;

		if (this.moveTimer >= 0){
			if (this.moveDir == 0){
				drawSprite(this.x,this.y,1,2);
			}
			else if (this.moveDir == 1){
				drawSprite(this.x,this.y,5,2)
			}
			else if (this.moveDir == 2){
				drawSprite(this.x,this.y,2,1)
			}
			else if (this.moveDir == 3){
				drawSprite(this.x,this.y,6,2)
			}
		}
		else if(this.moveTimer <= 0 && this.moveTimer >= -0.5){
			if (this.moveDir == 0){
				drawSprite(this.x,this.y,2,2);
			}
			else if (this.moveDir == 1){
				drawSprite(this.x,this.y,3,2)
			}
			else if (this.moveDir == 2){
				drawSprite(this.x,this.y,3,1)
			}
			else if (this.moveDir == 3){
				drawSprite(this.x,this.y,4,2);
			}
		}
		if(this.moveTimer <= -0.4){
			this.moveTimer = this.moveTimerLen;
		}
	}
}

Player.prototype.render = function(){
	//ctx.fillStyle = "red";
	//ctx.fillRect(this.x,this.y,this.size,this.size);
	drawSprite(this.x,this.y,0,4);
	if (this.walking){
		this.walk();
	}
	else if(this.shooting){
		if (this.moveDir == 2){
			drawSprite(this.x,this.y,0,3);
		}
		else if (this.moveDir == 0){
			drawSprite(this.x,this.y,1,2)
		}
		else if (this.moveDir == 1){
			drawSprite(this.x,this.y,3,3);
		}
		else if (this.moveDir == 3){
			drawSprite(this.x,this.y,4,3);
		}
	}
	else{
		if (this.moveDir == 0){
			drawSprite(this.x,this.y,1,1);
		}
		else if (this.moveDir == 1){
			drawSprite(this.x,this.y,3,2);
		}
		else if (this.moveDir == 2){
			drawSprite(this.x,this.y,0,1);
		}
		else if(this.moveDir == 3){
			drawSprite(this.x,this.y,4,2);
		}
	}

	for (var i = 0; i < this.bulletMax; i++){
		if (this.bullets[i].isAlive){
			this.bullets[i].render("black");
		}
		this.bullets[i].particles.render();
	}
}

//bullet

function Bullet(){
	this.speed = 5;

	this.isAlive = false;
	this.size = 2;
	this.particles = new Particles(this.x,this.y,50);
}
Bullet.prototype = new Entity();

Bullet.prototype.shoot = function(x,y,dir){
	this.xa = 0;
	this.ya = 0;
	this.x = x;
	this.y = y;
	this.particles.reset(this.x,this.y);

	if (dir == 0){
		this.ya = -this.speed;
	}
	else if (dir == 1){
		this.xa = this.speed;
	}
	else if (dir == 2){
		this.ya = this.speed;
	}
	else if (dir == 3){
		this.xa = -this.speed;
	}
}

Bullet.prototype.update = function(){
	if (this.isAlive){
		if (this.x < 0 || this.x >= width ||
			this.y < 0 || this.y >= height)
		{
			this.isAlive = false;
		}

		for (var i = 0; i < level.tiles.length; i++){
			var e = level.tiles[i];

			if (this.collideEasy(e)){
				if (e.solid){
					this.isAlive = false;
					this.particles.running = true;
					hitSound.currentTime = 0;
					hitSound.play();
				}	
			}
		}
	}
	this.particles.update(this.x,this.y);

	if (this.isAlive){
		this.x += this.xa;
		this.y += this.ya;
	}
}
Bullet.prototype.render = function(){
	ctx.fillStyle = "black";
	ctx.fillRect(this.x,this.y,this.size,this.size);
}