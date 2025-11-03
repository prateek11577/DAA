const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

let nodes = [];
let edges = [];
let adj = [];
let vertexCount = 0;

document.getElementById("setVertices").onclick = () => {
  vertexCount = parseInt(document.getElementById("vertexCount").value);
  nodes = [];
  edges = [];
  adj = Array.from({ length: vertexCount }, () => []);
  generateNodes(vertexCount);
  drawGraph();
};

document.getElementById("addEdge").onclick = () => {
  const u = parseInt(document.getElementById("u").value);
  const v = parseInt(document.getElementById("v").value);
  if (isNaN(u) || isNaN(v) || u < 0 || v < 0 || u >= vertexCount || v >= vertexCount) {
    alert("Enter valid vertex indices!");
    return;
  }
  edges.push([u, v]);
  adj[u].push(v);
  adj[v].push(u);
  drawGraph();
};

document.getElementById("colorGraph").onclick = () => {
  if (vertexCount === 0) return alert("Set vertices first!");
  const colors = colorGraph();
  applyColors(colors);
  drawGraph();
};

document.getElementById("resetGraph").onclick = () => {
  nodes = [];
  edges = [];
  adj = [];
  vertexCount = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};

// Auto-layout nodes in a circle
function generateNodes(n) {
  const radius = 200;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    nodes.push({ x, y, color: "gray" });
  }
}

function drawGraph() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Draw edges
  edges.forEach(([u, v]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[u].x, nodes[u].y);
    ctx.lineTo(nodes[v].x, nodes[v].y);
    ctx.stroke();
  });
  // Draw nodes
  nodes.forEach((n, i) => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
    ctx.fillStyle = n.color;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.fillText(i, n.x - 5, n.y + 5);
  });
}

function colorGraph() {
  const colors = new Array(vertexCount).fill(-1);
  colors[0] = 0;
  for (let u = 1; u < vertexCount; u++) {
    const used = new Set(adj[u].map(v => colors[v]).filter(c => c !== -1));
    for (let c = 0; ; c++) {
      if (!used.has(c)) {
        colors[u] = c;
        break;
      }
    }
  }
  return colors;
}

function applyColors(colors) {
  const palette = ["#e74c3c", "#3498db", "#2ecc71", "#f1c40f", "#9b59b6", "#e67e22", "#1abc9c"];
  nodes.forEach((n, i) => {
    n.color = palette[colors[i] % palette.length];
  });
}
