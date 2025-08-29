// tests/ocultarDatosSensibles.test.js

describe('Ocultamiento de datos sensibles', () => {
  const usuarioSimulado = {
    id: 1,
    nombre: 'Vinicio Valdez',
    correo: 'vinicio@example.com',
    password: 'hashedPassword123',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    secretKey: 'claveSecreta123',
    rol: 'admin',
  };

  function sanitizarUsuario(usuario) {
    const { password, token, secretKey, ...usuarioSeguro } = usuario;
    return usuarioSeguro;
  }

  test('El objeto retornado no debe incluir campos sensibles como password, token o secretKey', () => {
    const resultado = sanitizarUsuario(usuarioSimulado);

    expect(resultado).not.toHaveProperty('password');
    expect(resultado).not.toHaveProperty('token');
    expect(resultado).not.toHaveProperty('secretKey');
    expect(resultado).toHaveProperty('nombre', 'Vinicio Valdez');
    expect(resultado).toHaveProperty('correo', 'vinicio@example.com');
  });
});

//npx jest tests/ocultarDatosSensibles.test.js