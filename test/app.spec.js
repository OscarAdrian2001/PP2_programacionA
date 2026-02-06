// me llamo : oscar dominguez

describe('Pruebas unitarias del cliente', () => {

  it('Debe existir la función formatearUsuario', () => {
    // Arrange
    let existe;

    // Act
    existe = typeof formatearUsuario === 'function';

    // Assert
    expect(existe).toBeTrue();
  });

  it('Debe devolver el nombre del usuario', () => {
    // Arrange
    const usuario = { nombre: 'Juan Perez', edad: 25 };

    // Act
    const resultado = formatearUsuario(usuario);

    // Assert
    expect(resultado).toBe('Juan Perez');
  });

});

