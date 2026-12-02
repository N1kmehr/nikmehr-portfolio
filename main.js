document.getElementById('year').textContent = new Date().getFullYear();
const preview = document.getElementById('mini-grid');
const path = new Set([43,44,45,31,17,18,19,20,21,35,49,63,77,78,79,80,81]);
const walls = new Set([4,18,32,46,60,88,102,8,36,50,64,92,106]);
for (let i = 0; i < 112; i++) {
  const cell = document.createElement('span');
  cell.className = 'mini-cell';
  if (path.has(i)) cell.classList.add('path');
  else if (walls.has(i)) cell.classList.add('wall');
  else if (i % 14 < 7 && i > 14 && i < 85) cell.classList.add('visited');
  if (i === 43 || i === 81) cell.classList.add('endpoint');
  preview.append(cell);
}
