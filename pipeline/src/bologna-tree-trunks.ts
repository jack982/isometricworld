/** BO-008A: bounded procedural stems, not measured municipal trunk dimensions. */
export function bolognaTrunkScale(crownRadiusM: number, crownCenterHeightM: number): [number, number, number] {
  if (!Number.isFinite(crownRadiusM) || crownRadiusM <= 0 || !Number.isFinite(crownCenterHeightM) || crownCenterHeightM <= 0) {
    throw new Error('Bologna trunk requires a valid existing crown radius/center height');
  }
  const radiusM = Math.max(0.1, Math.min(0.22, crownRadiusM * 0.055));
  // The existing unit cylinder starts at local z=0; overlap its top with the unchanged crown center.
  return [radiusM, radiusM, crownCenterHeightM];
}
