window.boardCues = [[0, "plain", "Fingers open", "No contact", "Erase only the incorrect steps"], [1.5, "plain", "Wrist view", "Approach the eraser", "Line up the gripper"], [2.3, "skill", "Verify contact", "Wrist torque limit", "Check the grip"], [3.75, "empty", "No contact", "Empty test lift", "The lift missed the eraser"], [4.4, "skill", "Regrasp", "After a missed lift", "Try a second grip"], [5.75, "skill", "Regrasp", "Both fingers in contact", "Lift the eraser"], [6.6, "hold", "Eraser held", "Both fingers in contact", "Move to the last line"], [9.13, "plain", "First wipe", "Erase x = 2", "Erase x = 2"], [11.32, "hold", "Eraser held", "One error left", "One incorrect line left"], [14.33, "plain", "Second wipe", "Erase 3x = 6", "Erase 3x = 6"], [16.5, "alert", "Left finger alert", "2 actions discarded", "Stop the wipe immediately"], [18, "skill", "Contact recovery", "Lift off the board", "Lift without losing the grip"], [20.27, "hold", "Eraser held", "Lift complete", "Check the result"], [21.12, "hold", "Eraser held", "Two correct lines remain", "Both correct lines preserved"], [23.54, "plain", "Fingers open", "No contact", "Erase only the incorrect steps"]];

// [cover video seconds, elapsed experiment seconds] relative to the first shot.
// Interpolate between edit points at the frame rate of the cover video.
window.boardElapsedCues = [
  [0,0],[1.4667,8],[1.5,119],[1.98,125.08],[2.3,128.4],[3.28,137.7],
  [3.37,159],[3.75,166.62],[4.36,176.45],[4.4,176.7],[4.68,186.96],[5.29,195],
  [5.75,199.75],[5.98,204.89],[6.28,207.3],[6.57,221.4],[6.6,233.65],[7.47,242.15],
  [7.93,254.53],[8,272.83],[8.31,274.71],[8.4,277.1],[8.6,278.95],[8.72,282.7],
  [8.77,296.25],[9.07,300.39],[9.13,317.35],[10.56,335.97],[10.62,347.8],[10.97,349.25],
  [11.08,351.6],[11.63,354.6],[12,357.22],[12.59,360.14],[12.97,372.92],[13.43,375.75],
  [13.5,378],[14,381.86],[14.26,384.3],[14.33,397.25],[15.1,409.61],[15.16,422.91],
  [16.46,432.41],[16.5,432.625],[17.29,433.18],[17.96,437],[18,437.34],[18.19,447.45],
  [19.05,449.8],[19.15,457.82],[20.15,461],[20.27,471.21],[21.08,475.96],[21.2,478.29],
  [22.01,484.95],[22.51,487.39],[23.5,491.75],[24,495.6]
];
