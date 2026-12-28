/* Shared live readout written by the GridCanvas loop each frame and read by the
   fixed chrome. A plain object avoids re-rendering React sixty times a second. */
export const telemetry = { x: 0, y: 0, vel: 0 };
