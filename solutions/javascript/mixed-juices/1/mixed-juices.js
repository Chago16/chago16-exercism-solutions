// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  switch (name) {
    case 'Pure Strawberry Joy':
      return 0.5;
      break;
    case 'Green Garden':
      return 1.5;
      break;
    case 'Energizer':
      return 1.5;
      break;
    case 'Tropical Island':
      return 3;
      break;
    case 'All or Nothing':
      return 5;
      break;
    default:
      return 2.5;
      break;
  }
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let wedgesProduced = 0;
  let limesCut = 0;
  while (wedgesProduced < wedgesNeeded && limes.length > 0) {
    let limeToCut = limes.shift();
    limesCut++;
    switch(limeToCut) {
      case 'small':
        wedgesProduced += 6;
        break;
      case 'medium':
        wedgesProduced += 8;
        break;
      case 'large':
        wedgesProduced += 10;
        break;
      default:
        return 0;
        break;
    } 
  }
  return limesCut;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let toPrepareNow;
  let timeNeeded;

  while (timeLeft > 0) {
    timeNeeded = timeToMixJuice(toPrepareNow);
    timeLeft -= timeNeeded;
    toPrepareNow = orders.shift();
  }

  return orders;
}
