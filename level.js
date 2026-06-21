//tile
function Tile(x,y,t,solid){
	this.x = x;
	this.y = y;
	this.type = t;
	this.solid = solid;

}
Tile.prototype = new Entity();

Tile.prototype.render = function(){
	if (this.type == 0){
		drawSprite(this.x,this.y,1,0);
	}
	else if(this.type == 2){
		drawSprite(this.x,this.y,2,0);
	}
	else if(this.type == 1){
		drawSprite(this.x,this.y,0,0);
	}
}
//level
var lvl1 = [
	[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
	[0,2,2,2,0,2,2,2,2,2,2,2,0,0,0,0,0],	
	[0,0,1,1,2,1,1,1,1,1,1,1,2,2,0,0,0],
	[0,2,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
	[0,1,1,0,1,1,1,1,5,1,1,1,1,1,2,0,0],
	[0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,0,0],
	[0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

function Level(x,y){
	this.x = x;
	this.y = y;
	this.size = 16;
	this.player;

	this.tiles = new Array();

	for (var y = 0; y < lvl1.length; y++){
		for (var x = 0; x < lvl1[y].length; x++){
			var type = lvl1[y][x];

			if (type == 0){
				this.addTile(new Tile(x * this.size,y * this.size,type,true));
			}
			else if (type == 1){
				this.addTile(new Tile(x * this.size, y * this.size,type,false));
			}
			else if(type == 2){
				this.addTile(new Tile(x * this.size, y * this.size,type,false))
			}
			else if(type == 5){
				//player
				this.player = new Player(x * this.size, y * this.size);
				this.addTile(new Tile(x * this.size, y * this.size,1,false));
			}
		}
	}
}
Level.prototype.addTile = function(tile){
	this.tiles.push(tile);
}
Level.prototype.update = function(){
	this.player.update();
}

Level.prototype.render = function(){
	for (var i = 0; i < this.tiles.length; i++){
		if (!this.tiles[i].solid){
			this.tiles[i].render("white");
		}
	}
	this.player.render("#BA3232");

	for (var i = 0; i < this.tiles.length; i++){
		if (this.tiles[i].solid){
			this.tiles[i].render("black");
		}
	}
}