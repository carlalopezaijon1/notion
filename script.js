const grid = document.getElementById('grid');
const imageInput = document.getElementById('imageInput');

imageInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const item = document.createElement('div');
      item.className = 'grid-item';
      item.innerHTML = `<img src="${event.target.result}" alt="Image">`;
      // Añadimos al principio del grid
      grid.prepend(item);
    };
    reader.readAsDataURL(file);
  });

  // Limpiar el input para poder subir la misma imagen otra vez si se quiere
  imageInput.value = '';
});
