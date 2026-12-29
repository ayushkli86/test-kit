import test from 'node:test';
import assert from 'node:assert/strict';
import { safeErrorDiagnostic } from '../../src/errors/diagnostic.js';

test('filesystem and process errors persist their code, not absolute-path messages', () => {
  const message = "EACCES: permission denied, open '/home/ayush/private/session.json'";
  for (const code of ['EACCES', 'ENOENT', 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER', 'UV_EOF']) {
    assert.equal(safeErrorDiagnostic(Object.assign(new Error(message), { code })), code);
  }
  assert.doesNotMatch(safeErrorDiagnostic(Object.assign(new Error(message), { code: 'EACCES' })), /\/home\/ayush/);
});

test('ordinary application errors retain their useful message', () => {
  assert.equal(safeErrorDiagnostic(new Error('Design image changed after import.')), 'Design image changed after import.');
  assert.equal(safeErrorDiagnostic({}), 'Operation failed.');
  assert.equal(safeErrorDiagnostic(Object.assign(new Error('safe message'), { code: 'not-a-code' })), 'safe message');
});
