const bcrypt = require('bcrypt');

describe('Gestión segura de contraseñas', () => {
  const password = 'miClaveSegura123';

  it('Debe generar un hash distinto al texto original', async () => {
    const hash = await bcrypt.hash(password, 10);
    expect(hash).not.toBe(password);
  });

  it('Debe validar correctamente la contraseña con el hash', async () => {
    const hash = await bcrypt.hash(password, 10);
    const resultado = await bcrypt.compare(password, hash);
    expect(resultado).toBe(true);
  });

  it('Debe fallar al validar una contraseña incorrecta', async () => {
    const hash = await bcrypt.hash(password, 10);
    const resultado = await bcrypt.compare('otraClave', hash);
    expect(resultado).toBe(false);
  });
});

//npx jest tests/hashPassword.test.js