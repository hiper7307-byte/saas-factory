async function loadVersions() {
  const res = await fetch("http://localhost:3000/api/versions");
  const versions = await res.json();

  const ul = document.getElementById("versions");
  ul.innerHTML = "";

  versions.forEach((v) => {
    const li = document.createElement("li");
    li.textContent = `Version ${v.version} (${v.id})`;
    ul.appendChild(li);
  });
}

async function loadDiff() {
  const res = await fetch("http://localhost:3000/api/versions/diff");
  const diff = await res.json();

  const pre = document.getElementById("diff");
  pre.textContent = JSON.stringify(diff, null, 2);
}

loadVersions();
loadDiff();
