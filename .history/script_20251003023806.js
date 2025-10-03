const container = document.getElementById("container");
const text = document.getElementById("text");

const totalTime = 7500;
const breatheTime = (totalTime / 5) * 2;
const holdTime = totalTime / 5;

console.log(breatheTime, holdTime);

function breathAnimation() {
  console.log("Breath In!");

  setTimeout(() => {
    console.log("Hold");

    setTimeout(() => {
      console.log("Breathe Out!");
    }, holdTime);
  }, breatheTime);
}
