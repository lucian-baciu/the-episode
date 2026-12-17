export type Vars = Record<string, string | number>;

/** Replaces {name} placeholders. Unknown placeholders are left as they are. */
export const interpolate = (text: string, vars: Vars = {}) =>
  text.replace(/\{(\w+)\}/g, (match, name) => String(vars[name] ?? match));
