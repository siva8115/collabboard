// DEV A owns this module. Implement demo-only login behaviour here.
// Never collect, store, or transmit real passwords in this learning project.
export function validateLoginInput(email, password) {
  return Boolean(email && email.includes("@") && password && password.length >= 6);
}
