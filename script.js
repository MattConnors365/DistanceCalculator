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

  const { distance } = calculateDistance(x1, y1, x2, y2);

  document.getElementById("output").textContent =
    `Distance: ${distance.toFixed(2)}`;
});
