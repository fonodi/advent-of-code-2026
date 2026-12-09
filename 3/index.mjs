import { data as rows } from './data.mjs'

let squares = 0
for (let rowIndex = 0; rowIndex < rows.length; ++rowIndex) {
	for (let charIndex = 0; charIndex < rows[rowIndex].length; ++charIndex) {
		// skip the dot
		if (rows[rowIndex][charIndex] === '.') continue
		// If you find a hash, go to the next hash, and fix the distance
		let distance = 0
		for (let hashIndex = charIndex + 1; hashIndex < rows[rowIndex].length; ++hashIndex) {
			distance++
			if (rows[rowIndex][hashIndex] === '.') continue
			// Check if there is a bottom left corner at all
			if (!rows[rowIndex + distance]) continue
			// check if there is a hash in the bottom left corner
			if (rows[rowIndex + distance][hashIndex] !== '#') continue
			// If there is one going to , than check if there is a bottom right corner
			// if there IS a bottom right corner, add to the square count
			if (rows[rowIndex + distance][hashIndex] === '#') {
				squares++
			}
		}
	}
}
console.log(squares)
