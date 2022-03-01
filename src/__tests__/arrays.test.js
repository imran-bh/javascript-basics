import { flatten, chunk, unique, groupBy } from '../arrays';

describe('Array functions', () => {
  test('flatten nested arrays', () => {
    expect(flatten([1, [2, [3, 4]]])).toEqual([1, 2, 3, 4]);
  });
  
  test('chunk array', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
  
  test('get unique values', () => {
    expect(unique([1, 2, 2, 3])).toEqual([1, 2, 3]);
  });
});
