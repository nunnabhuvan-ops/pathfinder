const rows = 15;
const cols = 20;

const grid = document.getElementById("grid");

let mode = "wall";
let start = null;
let end = null;

let board = [];

function buildGrid() {
  grid.innerHTML = "";
  board = [];

  for (let r = 0; r < rows; r++) {
    let row = [];

    for (let c = 0; c < cols; c++) {
      row.push(0);

      const cell = document.createElement("div");
      cell.className = "cell";

      cell.dataset.r = r;
      cell.dataset.c = c;

      cell.addEventListener("click", () => {
        handleCellClick(r, c, cell);
      });

      grid.appendChild(cell);
    }

    board.push(row);
  }
}

function handleCellClick(r, c, cell) {
  if (mode === "start") {
    document
      .querySelectorAll(".start")
      .forEach((x) => x.classList.remove("start"));

    cell.classList.remove("wall");
    cell.classList.add("start");

    board[r][c] = 0;
    start = [r, c];
  } else if (mode === "end") {
    document.querySelectorAll(".end").forEach((x) => x.classList.remove("end"));

    cell.classList.remove("wall");
    cell.classList.add("end");

    board[r][c] = 0;
    end = [r, c];
  } else {
    if (cell.classList.contains("start") || cell.classList.contains("end"))
      return;

    cell.classList.toggle("wall");

    board[r][c] = cell.classList.contains("wall") ? 1 : 0;
  }
}

function getCell(r, c) {
  return document.querySelector(`[data-r="${r}"][data-c="${c}"]`);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clearVisited() {
  document
    .querySelectorAll(".visited")
    .forEach((x) => x.classList.remove("visited"));

  document.querySelectorAll(".path").forEach((x) => x.classList.remove("path"));
}

async function drawPath(parent) {
  let current = end;
  let length = 0;

  while (current) {
    const [r, c] = current;

    if (
      !(r === start[0] && c === start[1]) &&
      !(r === end[0] && c === end[1])
    ) {
      getCell(r, c).classList.add("path");
      await sleep(25);
    }

    current = parent[r][c];
    length++;
  }

  return length;
}

async function bfs() {
  if (!start || !end) {
    alert("Select Start and End Nodes");
    return;
  }

  clearVisited();

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));

  const queue = [];

  queue.push(start);

  visited[start[0]][start[1]] = true;

  let visitedCount = 0;

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  const startTime = performance.now();

  while (queue.length > 0) {
    const [r, c] = queue.shift();

    visitedCount++;

    if (!(r === start[0] && c === start[1])) {
      getCell(r, c).classList.add("visited");
      await sleep(10);
    }

    if (r === end[0] && c === end[1]) {
      const endTime = performance.now();

      const pathLength = await drawPath(parent);

      document.getElementById("result").innerHTML = `
                BFS Completed<br>
                Nodes Visited: ${visitedCount}<br>
                Path Length: ${pathLength}<br>
                Time: ${(endTime - startTime).toFixed(2)} ms<br>
                Complexity: O(V + E)
                `;

      return;
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !visited[nr][nc] &&
        board[nr][nc] === 0
      ) {
        visited[nr][nc] = true;

        parent[nr][nc] = [r, c];

        queue.push([nr, nc]);
      }
    }
  }

  document.getElementById("result").innerHTML = "No Path Found";
}

async function dfs() {
  if (!start || !end) {
    alert("Select Start and End Nodes");
    return;
  }

  clearVisited();

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));

  const stack = [];

  stack.push(start);

  let visitedCount = 0;

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  const startTime = performance.now();

  while (stack.length > 0) {
    const [r, c] = stack.pop();

    if (visited[r][c]) continue;

    visited[r][c] = true;

    visitedCount++;

    if (!(r === start[0] && c === start[1])) {
      getCell(r, c).classList.add("visited");
      await sleep(10);
    }

    if (r === end[0] && c === end[1]) {
      const endTime = performance.now();

      const pathLength = await drawPath(parent);

      document.getElementById("result").innerHTML = `
                DFS Completed<br>
                Nodes Visited: ${visitedCount}<br>
                Path Length: ${pathLength}<br>
                Time: ${(endTime - startTime).toFixed(2)} ms<br>
                Complexity: O(V + E)
                `;

      return;
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !visited[nr][nc] &&
        board[nr][nc] === 0
      ) {
        parent[nr][nc] = [r, c];

        stack.push([nr, nc]);
      }
    }
  }

  document.getElementById("result").innerHTML = "No Path Found";
}

document.getElementById("startMode").addEventListener("click", () => {
  mode = "start";
  document.getElementById("modeText").textContent = "Start Node";
});

document.getElementById("endMode").addEventListener("click", () => {
  mode = "end";
  document.getElementById("modeText").textContent = "End Node";
});

document.getElementById("wallMode").addEventListener("click", () => {
  mode = "wall";
  document.getElementById("modeText").textContent = "Wall Mode";
});

document.getElementById("bfsBtn").addEventListener("click", bfs);

document.getElementById("dfsBtn").addEventListener("click", dfs);

document.getElementById("clearBtn").addEventListener("click", () => {
  location.reload();
});

buildGrid();
