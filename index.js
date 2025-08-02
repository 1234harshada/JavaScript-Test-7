// 1. Zig-Zag Sort

function zigZagSort(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (i % 2 === 0) {                             // Even index: current < next
            if (arr[i] > arr[i + 1]) {
                let temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
            }
        } else {                                       // Odd index: current > next
            if (arr[i] < arr[i + 1]) {
                let temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
            }
        }
    }
    return arr;
}
console.log(zigZagSort([4, 3, 7, 8, 6, 2, 1]));




















// 2. Rotate Array by K 

function rotateRight(arr, k) {
    for (let i = 0; i < k; i++) {
        let last = arr[arr.length - 1];                       // Store last element
        for (let j = arr.length - 1; j > 0; j--) {
            arr[j] = arr[j - 1];                              // Shift elements to right
        }
        arr[0] = last;                                       // Move last to front
    }
    return arr;
}
console.log(rotateRight([1, 2, 3, 4, 5, 6, 7], 3));





















// 3. Group Anagrams

function groupAnagrams(words) {
    let groups = {};

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let sorted = word.split('').sort().join('');                      // Sorted version of word

        if (!groups[sorted]) {
            groups[sorted] = [];                                         // Create new group if not exists
        }
        groups[sorted].push(word);                                       // Add word to its group
    }

    let result = [];
    for (let key in groups) {
        result.push(groups[key]);                                        // Push each group to result
    }

    return result;
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));