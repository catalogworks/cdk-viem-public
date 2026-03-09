export type MethodParameters<T> = T extends (...args: infer P) => unknown
  ? P
  : never;
