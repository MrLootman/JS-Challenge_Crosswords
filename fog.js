const canvas = document.getElementById("fog");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let time = 0;

function noise(x, y) {
  return (Math.sin(x * 0.01 + y * 0.01 + time * 0.0003) + 1) / 2;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let imgData = ctx.createImageData(canvas.width, canvas.height);

  for (let i = 0; i < imgData.data.length; i += 4) {
    let x = (i / 4) % canvas.width;
    let y = Math.floor(i / 4 / canvas.width);
    let val = noise(x, y) * 255;

    imgData.data[i] = val;
    imgData.data[i + 1] = val;
    imgData.data[i + 2] = val;
    imgData.data[i + 3] = 12;
  }

  ctx.putImageData(imgData, 0, 0);
  time++;
  requestAnimationFrame(draw);
}

draw();
