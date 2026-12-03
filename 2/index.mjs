import { data } from './data.mjs'

const waypoints = 'roygbv'.split('')
const doubleWaypoints = [...waypoints, ...waypoints]
const instructions = data.split('')
let lastInstruction = 'r'

const steps = []
for (const instruction of instructions) {
    const lastInstructionPosition = waypoints.indexOf(lastInstruction)
    if (lastInstructionPosition === -1) {
        console.log('🚨 There cant fint instruction!', lastInstruction)
        break
    }

    let step = 0
    for (let i = lastInstructionPosition + 1; i <= doubleWaypoints.length; ++i) {
        step++
        if (doubleWaypoints[i] === instruction) break
    }
    steps.push(step)
    lastInstruction = instruction
}

const result = steps.reduce((acc, step) => acc + step, 0)
console.log(result)