import Corporation from '@/services/enum/Corporation'

/**
 * Select a Corporation for one of the slots. If it was selected for another slot already, both are swapped.
 * @param corporations Corporations in the order A, B, C
 * @param index Index of the slot to change
 * @param corporation New Corporation
 */
export default function replaceCorporation(corporations : readonly Corporation[], index : number, corporation : Corporation) : Corporation[] {
  const previous = corporations[index]
  return corporations.map((item, itemIndex) => {
    if (itemIndex == index) {
      return corporation
    }
    return item == corporation ? previous : item
  })
}
