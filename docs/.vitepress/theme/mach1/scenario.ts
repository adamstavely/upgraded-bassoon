// The step the scenario shows, shared by the path figure and the step list in the page body.
import { ref } from 'vue'
import { SC } from './data'
export const scenarioStep = ref(0)
export function goStep(i: number) {
  scenarioStep.value = Math.max(0, Math.min(SC.length - 1, i))
  if (typeof history !== 'undefined') history.replaceState(history.state, '', `#step-${scenarioStep.value + 1}`)
}
