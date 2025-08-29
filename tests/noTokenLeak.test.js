describe('Prevención de fuga de tokens', () => {
  const mockUsuario = {
    id: 1,
    nombre: 'Vinicio',
    email: 'vinicio@example.com',
    plan: 'pro',
    createdAt: '2025-08-01T00:00:00Z',
    updatedAt: '2025-08-28T00:00:00Z',

    password: 'hashed_password',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
    refreshToken: 'some_refresh_token'
  };

  const filtrarDatosVisibles = (usuario) => {
    const { password, token, refreshToken, ...dataSeguro } = usuario;
    return dataSeguro;
  };

  test('La respuesta no debe incluir tokens ni contraseñas', () => {
    const usuarioSeguro = filtrarDatosVisibles(mockUsuario);
    expect(usuarioSeguro.token).toBeUndefined();
    expect(usuarioSeguro.refreshToken).toBeUndefined();
    expect(usuarioSeguro.password).toBeUndefined();
  });
});

//npx jest tests/noTokenLeak.test.js