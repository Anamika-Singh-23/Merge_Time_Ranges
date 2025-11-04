
/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges)) {
    throw new TypeError('ranges must be an array of [start, end] pairs');
  }
  if (typeof threshold !== 'number' || threshold < 0) {
    throw new TypeError('threshold must be a non-negative number');
  }
  if (ranges.length === 0) return [];


  const normalized = ranges.map(r => {
    if (!Array.isArray(r) || r.length !== 2) {
      throw new TypeError('each range must be an array [start, end]');
    }
    const [s, e] = r;
    if (typeof s !== 'number' || typeof e !== 'number') {
      throw new TypeError('start and end must be numbers (timestamps in ms)');
    }

    return s <= e ? [s, e] : [e, s];
  });

  
  normalized.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currStart, currEnd] = normalized[0];

  for (let i = 1; i < normalized.length; i++) {
    const [nextStart, nextEnd] = normalized[i];

     
    if (nextStart <= currEnd + threshold) {
     
      currEnd = Math.max(currEnd, nextEnd);
    } else {
      
      merged.push([currStart, currEnd]);
      currStart = nextStart;
      currEnd = nextEnd;
    }
  }

  
  merged.push([currStart, currEnd]);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
