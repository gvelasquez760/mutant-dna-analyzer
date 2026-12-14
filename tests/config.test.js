const NAMES = ['DATABASE_USERNAME', 'DATABASE_PASSWORD', 'DATABASE_NAME', 'DATABASE_HOSTNAME'];
const original = process.env;

const loadConfig = (variables) => {
  process.env = { ...original };
  NAMES.forEach((name) => delete process.env[name]);
  Object.assign(process.env, variables);
  jest.resetModules();
  return require('../src/database/config/config');
};

afterEach(() => {
  process.env = original;
});

describe('database config', () => {
  it.each(['test', 'dev'])('%s points to a local database when no variable is set', (env) => {
    expect(loadConfig({})[env].host).toBe('localhost');
  });

  it.each(['test', 'dev', 'production'])('%s reads the DATABASE_* variables', (env) => {
    const config = loadConfig({
      DATABASE_USERNAME: 'user',
      DATABASE_PASSWORD: 'pass',
      DATABASE_NAME: 'name',
      DATABASE_HOSTNAME: 'db.example.com'
    });
    expect(config[env]).toMatchObject({
      username: 'user',
      password: 'pass',
      database: 'name',
      host: 'db.example.com'
    });
  });
});
