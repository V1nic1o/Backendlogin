// tests/validarCorreo.test.js

function esCorreoValido(correo) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(correo);
}

describe('Validación de formato de correo electrónico', () => {
  test('Correo válido debe pasar la validación', () => {
    const correo = 'usuario@test.com';
    expect(esCorreoValido(correo)).toBe(true);
  });

  test('Correo sin @ no debe pasar', () => {
    const correo = 'usuariotest.com';
    expect(esCorreoValido(correo)).toBe(false);
  });

  test('Correo sin dominio no debe pasar', () => {
    const correo = 'usuario@';
    expect(esCorreoValido(correo)).toBe(false);
  });

  test('Correo con espacios no debe pasar', () => {
    const correo = 'usuario @test.com';
    expect(esCorreoValido(correo)).toBe(false);
  });
});


//npx jest tests/validarCorreo.test.js