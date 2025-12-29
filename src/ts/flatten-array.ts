// Flatten an Array without Array.flat
// Input: [1,2,3,[4,5,6,[7,8,[10,1 1]11,9]]]
// Output: [1,2,3,4,5,6,7,8,10,11,9]

export function flattenArray(arr: unknown[]) {
  if (!arr) return []

  const stack = [...arr]
  const flatArr = []

  while (stack.length) {
    const item = stack.pop()

    if (Array.isArray(item)) {
      stack.push(...item)
    } else if (typeof item === 'number') {
      flatArr.push(item)
    }
  }

  return flatArr.reverse()
}
