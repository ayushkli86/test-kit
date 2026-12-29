const ERROR_CODE = /^[A-Z][A-Z0-9_]{0,63}$/;

// OS and process errors often include absolute paths in their messages. Persist
// their stable code instead; keep ordinary application diagnostics readable.
export function safeErrorDiagnostic(error) {
  if (typeof error?.code === 'string' && ERROR_CODE.test(error.code)) return error.code;
  return typeof error?.message === 'string' ? error.message : 'Operation failed.';
}
