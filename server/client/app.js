// Oscar dominguez
// servicio rest
async function obtenerUsuario() {
  try {
    const response = await fetch('/api/user/1');
    const data = await response.json();
    document.getElementById('resultado').textContent =
      JSON.stringify(data, null, 2);
  } catch (error) {
    console.error(error);
  }


}

// Oscar dominguez
function formatearUsuario(usuario) {
  return usuario.nombre;
}
