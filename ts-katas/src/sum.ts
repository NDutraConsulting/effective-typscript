export function sum(values: number[]): number {

  return values.reduce((total, n) => total + n, 0);
}
