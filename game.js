const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const tileSize = 32;

let inBattle = false;

const map = [
[1,1,1,1,1,1,1,1,1,1],
[1,0,0,0,0,0,0,0,0,1],
[1,0,0,0,0,0,0,0,0,1],
[1,0,0,0,0,0,0,0,0,1],
[1,0,0,0,0,0,0,0,0,1],
[1,0,0,0,0,0,0,0,0,1],
[1,1,1,1,1,1,1,1,1,1]
];

const player = {x:2,y:2};

const joker = {
x:6,
y:3,
hp:30
};

let batmanHP = 40;

document.addEventListener("keydown",move);

function move(e){

if(inBattle) return;

let newX = player.x;
let newY = player.y;

if(e.key==="ArrowUp") newY--;
if(e.key==="ArrowDown") newY++;
if(e.key==="ArrowLeft") newX--;
if(e.key==="ArrowRight") newX++;

if(map[newY][newX]!==1){

player.x=newX;
player.y=newY;

}

if(player.x===joker.x && player.y===joker.y){

startBattle();

}

draw();

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let y=0;y<map.length;y++){
for(let x=0;x<map[y].length;x++){

if(map[y][x]===0) ctx.fillStyle="#2ecc71";
if(map[y][x]===1) ctx.fillStyle="#555";

ctx.fillRect(x*tileSize,y*tileSize,tileSize,tileSize);

}
}

ctx.fillStyle="black";
ctx.fillRect(player.x*tileSize,player.y*tileSize,tileSize,tileSize);

ctx.fillStyle="purple";
ctx.fillRect(joker.x*tileSize,joker.y*tileSize,tileSize,tileSize);

}

function startBattle(){

inBattle=true;

document.getElementById("battleUI").classList.remove("hidden");

updateHP();

}

function attack(type){

let damage=0;

if(type==="batarang") damage=8+Math.random()*5;
if(type==="punch") damage=6+Math.random()*4;
if(type==="gadget") damage=10+Math.random()*6;

joker.hp-=Math.floor(damage);

if(joker.hp<=0){

alert("Joker est vaincu !");
location.reload();

}

jokerAttack();

updateHP();

}

function jokerAttack(){

let damage=5+Math.random()*6;

batmanHP-=Math.floor(damage);

if(batmanHP<=0){

alert("Batman est vaincu...");
location.reload();

}

}

function updateHP(){

document.getElementById("jokerHP").innerText=Math.max(0,joker.hp);
document.getElementById("batHP").innerText=Math.max(0,batmanHP);

}

draw();