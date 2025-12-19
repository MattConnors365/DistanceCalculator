/**
 * Calculates distance between two points
 * @param {number} x1 The X coordinate of the first point
 * @param {number} y1 The Y coordinate of the first point
 * @param {number} x2 The X coordinate of the second point
 * @param {number} y2 The Y coordinate of the second point
 * @returns Object containing dx (distance on the x-axis), dy (distance on the y-axis), distance (combined distance)
 */
function calculateDistance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx ** 2 + dy ** 2);
  return { dx, dy, distance };
}



document.getElementById("exec").addEventListener("click", () => {
  const x1 = Number(document.getElementById("Ax").value);
  const y1 = Number(document.getElementById("Ay").value);
  const x2 = Number(document.getElementById("Bx").value);
  const y2 = Number(document.getElementById("By").value);

  const { dx, dy, distance } = calculateDistance(x1, y1, x2, y2);

  document.getElementById("output").textContent =
    `Distance: ${distance.toFixed(2)} units`;
  
  let dirX = "";
  let dirY = "";

  const useCustom = document.getElementById("showDirections").checked;

  // Defaults
  let posX = "East";
  let negX = "West";
  let posY = "North";
  let negY = "South";

  const outDirection = document.getElementById("outDirection");

  if (useCustom) {
    posX = document.getElementById("AxisPosX").value || posX;
    negX = document.getElementById("AxisNegX").value || negX;
    posY = document.getElementById("AxisPosY").value || posY;
    negY = document.getElementById("AxisNegY").value || negY;

    // X direction
    if (dx > 0) dirX = `${Math.abs(dx)} ${posX}`;
    else if (dx < 0) dirX = `${Math.abs(dx)} ${negX}`;

    // Y direction
    if (dy > 0) dirY = `${Math.abs(dy)} ${posY}`;
    else if (dy < 0) dirY = `${Math.abs(dy)} ${negY}`;

    let directionText = "";

    if (dirX && dirY) {
      directionText = `Move ${dirX} and ${dirY}`;
    } else if (dirX) {
      directionText = `Move ${dirX}`;
    } else if (dirY) {
      directionText = `Move ${dirY}`;
    } else {
      directionText = "No movement (same point)";
    }

    outDirection.textContent = directionText;
  } else {
    outDirection.textContent = "";
  }
});
