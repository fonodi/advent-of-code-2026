import { data } from './data.mjs'

const waypoints = 'roygbv'.split('')
const doubleWaypoints = [...waypoints, ...waypoints]
const instructions = data.split('')

// OPTIONAL: check what the first instruction is, and rearrange the waypoints accordingly

// Get the number of separate instructins in the string
const reducedIntructions = instructions.reduce((acc, instruction) => {
	if (acc[instruction]) {
		acc[instruction] = acc[instruction] + 1
	} else {
		acc[instruction] = 1
	}

	return acc
}, {})

const reducedIntructionsEntries = Object.entries(reducedIntructions)
reducedIntructionsEntries.sort(([a], [b]) => {
	if (waypoints.indexOf(a) < waypoints.indexOf(b)) {
		return -1
	}

	if (waypoints.indexOf(a) > waypoints.indexOf(b)) {
		return 1
	}

	return 0
})

// Chain the instructions so we get the correct number
let result = 0
let lastWaypoint = 'r'

for (const instruction of reducedIntructionsEntries) {
	const [key, value] = instruction
	const firstStepDiff = doubleWaypoints.indexOf(key) - doubleWaypoints.indexOf(lastWaypoint)

	result += value * 6 - firstStepDiff
	lastWaypoint = key
}

console.log(result)
