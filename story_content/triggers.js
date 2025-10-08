function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6XJi97tzwsy":
        Script1();
        break;
      case "6W76xJ0uUzs":
        Script2();
        break;
      case "67E8EHoERBF":
        Script3();
        break;
      case "5yPvJ6EcK5C":
        Script4();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  player.once(() => {
const target = object('6CHBzM1sDYj');
const duration = 750;
const easing = 'ease-out';
const id = '63oSDwabOIj';
const growAmount = 0.2;
const delay = 2062;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
