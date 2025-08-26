/* 
Run: node assessment2.js
*/

const moveZeroes = (nums) => {
  if (!Array.isArray) {
    throw new TypeError("Input must be an array");
  }

  let lastNonZeroIndex = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {

      nums[lastNonZeroIndex] = nums[i];
      lastNonZeroIndex++;
    }
  }
  for (let i = lastNonZeroIndex; i < nums.length; i++) {
    nums[i] = 0;
  }
  return nums;
};


console.log(moveZeroes([0,1,0,2,3,23,0.000034,-23]))