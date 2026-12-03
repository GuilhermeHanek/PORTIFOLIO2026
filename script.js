
document.querySelectorAll(".grid img").forEach(img => {
  img.addEventListener("click", () => {
    const viewer = document.createElement("div");

    viewer.className = "image-viewer";

    viewer.innerHTML = `
      <button class="close">×</button>
      <img src="${img.src}" alt="${img.alt}">
    `;

    document.body.appendChild(viewer);

    viewer.querySelector(".close").onclick = () => {
      viewer.remove();
    };

    viewer.onclick = event => {
      if (event.target === viewer) {
        viewer.remove();
      }
    };
  });
});
