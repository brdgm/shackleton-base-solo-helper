/**
 * Discount on Energy requirements reached on the Development track.
 * @param development Position on the Development track
 */
export default function getEnergyDiscount(development : number) : number {
  if (development >= 5) {
    return 2
  }
  return development >= 1 ? 1 : 0
}
