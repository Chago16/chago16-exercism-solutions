// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Calculates the total bird count.
 *
 * @param {number[]} birdsPerDay
 * @returns {number} total bird count
 */
export function totalBirdCount(birdsPerDay) {
  let birdCount = 0;
  
  for (let i =0; i < birdsPerDay.length; i++) {
    birdCount += birdsPerDay[i];
  }

  return birdCount;
}

/**
 * Calculates the total number of birds seen in a specific week.
 *
 * @param {number[]} birdsPerDay
 * @param {number} week
 * @returns {number} birds counted in the given week
 */
export function birdsInWeek(birdsPerDay, week) {
  let weeklyBirds = [];
  let birdCount = 0;
  
  for (let index = 0; index < week; index++) {
    for (let index2 = 0; index2 < 7; index2++) {
      let arrayCounter = index2 + (index * 7);
      birdCount += birdsPerDay[arrayCounter];
    }
    weeklyBirds[index] = birdCount;
    birdCount = 0;
  }

  return weeklyBirds[week - 1];
}

/**
 * Fixes the counting mistake by increasing the bird count
 * by one for every second day.
 *
 * @param {number[]} birdsPerDay
 * @returns {void} should not return anything
 */
export function fixBirdCountLog(birdsPerDay) {
  for (let index = 0; index < birdsPerDay.length; index++) {
    if (index % 2 == 0) {
      birdsPerDay[index] = birdsPerDay[index] + 1;
    }
  }

  return birdsPerDay;
}
