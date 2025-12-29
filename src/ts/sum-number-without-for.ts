// Find sum of numbers without a for loop (Hint: reduce() / recursion)

export function sumWithoutFor(arr: number[]) {
  return arr.reduce((prev, curr) => prev + curr)
}
