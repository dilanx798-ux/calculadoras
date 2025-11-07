const canvas = document.getElementById("trajectoryCanvas");
const ctx = canvas.getContext("2d");
const g = 9.8;

function startSimulation() {
  const v0 = parseFloat(document.getElementById("velocity").value);
  const angleDeg = parseFloat(document.getElementById("angle").value);
  const angleRad = angleDeg * Math.PI / 180;

  const vx = v0 * Math.cos(angleRad);
  const vy = v0 * Math.sin(angleRad);

  const tUp = vy / g;
  const hMax = (vy ** 2) / (2 * g);
  const tTotal = 2 * tUp;
  const range = vx * tTotal;

  const scale = 5;
  const margin = 50;
  canvas.width = range * scale + margin;
  canvas.height = hMax * scale + margin;

  document.getElementById("results").innerHTML = `
    <strong>Altura máxima:</strong> ${hMax.toFixed(2)} m<br>
    <strong>Tiempo de subida:</strong> ${tUp.toFixed(2)} s<br>
    <strong>Tiempo total de vuelo:</strong> ${tTotal.toFixed(2)} s<br>
    <strong>Alcance máximo:</strong> ${range.toFixed(2)} m<br><br>
    <details>
      <summary><strong> Ver procedimiento</strong></summary>
      <p>
        v₀ₓ = ${vx.toFixed(2)} m/s<br>
        v₀ᵧ = ${vy.toFixed(2)} m/s<br>
        H = (${vy.toFixed(2)}²) / (2·9.8) = ${hMax.toFixed(2)} m<br>
        t₁ = ${vy.toFixed(2)} / 9.8 = ${tUp.toFixed(2)} s<br>
        t = 2·${tUp.toFixed(2)} = ${tTotal.toFixed(2)} s<br>
        R = ${vx.toFixed(2)}·${tTotal.toFixed(2)} = ${range.toFixed(2)} m
      </p>
    </details>
  `;

  drawTrajectory(vx, vy, tTotal, scale);
}

function drawTrajectory(vx, vy, tTotal, scale) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let t = 0;
  const speedValue = parseInt(document.getElementById("speedControl").value);
  const dt = 0.01 + (100 - speedValue) * 0.002;

  function animate() {
    if (t > tTotal) return;
    const x = vx * t;
    const y = vy * t - 0.5 * g * t * t;
    const canvasX = x * scale;
    const canvasY = canvas.height - y * scale;

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(canvasX, canvasY, 3, 0, 2 * Math.PI);
    ctx.fill();

    t += dt;
    requestAnimationFrame(animate);
  }

  animate();
}