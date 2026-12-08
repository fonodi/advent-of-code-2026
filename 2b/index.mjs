import { data } from './data.mjs'

const waypoints = 'roygbv'.split('')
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
reducedIntructionsEntries.sort(([a,], [b,]) => {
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
for (const instruction of reducedIntructionsEntries) {
    const [key, value] = instruction

    console.log(key)
}

// const waypoints = 'roygbv'.split('')
// const doubleWaypoints = [...waypoints, ...waypoints]
// const instructions = data.split('')
// let lastInstruction = 'r'

// const steps = []
// for (const instruction of instructions) {
//     const lastInstructionPosition = waypoints.indexOf(lastInstruction)
//     if (lastInstructionPosition === -1) {
//         console.log('🚨 There cant fint instruction!', lastInstruction)
//         break
//     }

//     let step = 0
//     for (let i = lastInstructionPosition + 1; i <= doubleWaypoints.length; ++i) {
//         step++
//         if (doubleWaypoints[i] === instruction) break
//     }
//     steps.push(step)
//     lastInstruction = instruction
// }

// const result = steps.reduce((acc, step) => acc + step, 0)
// console.log(reducedIntructions)