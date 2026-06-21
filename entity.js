function Entity(x,y){
	this.x = x;
	this.y = y;

	this.xa = 0;
	this.ya = 0;

	this.size = 16;
	this.solid = false;
}

Entity.prototype.update = function(){

}
Entity.prototype.collide = function(e){
	if (e.solid){
		if (this.x + this.size + this.xa > e.x &&
			this.x + this.xa < e.x + e.size &&
			this.y + this.size > e.y &&
			this.y < e.y + e.size)
		{
			this.xa = 0;
			return true;
		}
		else if (this.x + this.size > e.x &&
			this.x < e.x + e.size &&
			this.y + this.size + this.ya > e.y &&
			this.y + this.ya < e.y + e.size)
		{
			this.ya = 0;
			return true;
		}
	}
	return false;
}
Entity.prototype.collideEasy = function(e){
	if (this.x + this.size > e.x &&
		this.x < e.x + e.size &&
		this.y + this.size > e.y &&
		this.y < e.y + e.size)
	{
		return true;
	}
	return false;
}

Entity.prototype.render = function(color){
	ctx.fillStyle = color;
	ctx.fillRect(this.x,this.y,this.size,this.size);
}