export class ReplayForgeError extends Error {
  constructor(message, code, options = {}) {
    super(message, options);
    this.name = "ReplayForgeError";
    this.code = code;
  }
}

export function assertCondition(condition, message, code = "INVALID_INPUT") {
  if (!condition) throw new ReplayForgeError(message, code);
}
