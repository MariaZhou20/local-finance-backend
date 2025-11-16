export function calculateDisbursementCapacity(totalAmount: number): number {
  return totalAmount ? totalAmount * 0.02 : 0;
}
