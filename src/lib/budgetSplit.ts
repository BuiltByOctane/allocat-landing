export interface Split {
  needs: number;
  wants: number;
  savings: number;
}

/**
 * The share of take-home pay for each part. 50/30/20 until fixed costs pass half the salary, then
 * the two common looser versions. Null when fixed costs alone pass 70%: no split fixes that.
 */
export function splitFor(salary: number, fixed: number): Split | null {
  const share = salary > 0 ? fixed / salary : 0;
  if (share <= 0.5) return { needs: 50, wants: 30, savings: 20 };
  if (share <= 0.6) return { needs: 60, wants: 20, savings: 20 };
  if (share <= 0.7) return { needs: 70, wants: 15, savings: 15 };
  return null;
}
