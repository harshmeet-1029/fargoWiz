/* 
Run: node assessment3.js
*/

const helperFunction = (current, countRef, visited) => {
  if (current === null) return;
  if (visited.has(current)) return;
  visited.add(current);
  for (const key in current) {
    if (Object.prototype.hasOwnProperty.call(current, key)) {
      countRef.value += 1;
      const value = current[key];
      if (value !== null && typeof value === "object") {
        helperFunction(current[key], countRef, visited);
      }
    }
  }
};

const countProperties = (obj) => {
  if (typeof obj !== "object" || obj === null) {
    throw new Error("Input must be an object");
  }

  const countRef = { value: 0 };
  const visited = new WeakSet();
  helperFunction(obj, countRef, visited);
  return countRef.value;
};

console.log(countProperties({ a: 1, b: { c: 2 } }));

console.log(countProperties({ a: 1, b: { c: 2, d: 3, e: { f: 4 } }, e: 4 }));
