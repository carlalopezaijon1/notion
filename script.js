const grid = document.getElementById('grid');
const imageInput = document.getElementById('imageInput');

imageInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const item = document.createElement('div');
      item.className = 'grid-item';
      item.innerHTML = `
        <img src="${event.target.result}" alt="Image">
        <div class="info">
          <input type="text" placeholder="Copy...">
          <input type="date" placeholder="Fecha de publicación">
        </div>
      `;
      grid.appendChild(item);
    };
    reader.readAsDataURL(file);
  });
});
