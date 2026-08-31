/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Creates a new visitor.
 *
 * @param {string} name
 * @param {number} age
 * @param {string} ticketId
 * @returns {Visitor} the visitor that was created
 */
export function createVisitor(name, age, ticketId) {
  const visitor = {
    name: name,
    age: age,
    ticketId: ticketId
  };
  return visitor;
}

/**
 * Revokes a ticket for a visitor.
 *
 * @param {Visitor} visitor the visitor with an active ticket
 * @returns {Visitor} the visitor without a ticket
 */
export function revokeTicket(visitor) {
  visitor['ticketId'] = null;
  return visitor;
}

/**
 * Determines the status a ticket has in the ticket tracking object.
 *
 * @param {Record<string, string|null>} tickets
 * @param {string} ticketId
 * @returns {string} ticket status
 */
export function ticketStatus(tickets, ticketId) {
  let ticketStat;
  
  if (tickets[ticketId] === undefined) {
    ticketStat = 'unknown ticket id';
  } else if (tickets[ticketId] === null) {
    ticketStat = 'not sold';
  } else {
    let name = tickets[ticketId];
    ticketStat = `sold to ${name}`;
  }

  return ticketStat;
}

/**
 * Determines the status a ticket has in the ticket tracking object
 * and returns a simplified status message.
 *
 * @param {Record<string, string|null>} tickets
 * @param {string} ticketId
 * @returns {string} ticket status
 */
export function simpleTicketStatus(tickets, ticketId) {
  let name = tickets[ticketId] ?? "invalid ticket !!!";
  return name;
}

/**
 * Determines the version of the GTC that was signed by the visitor.
 *  
 * @param {VisitorWithGtc} visitor
 * @returns {string | undefined} version
 */
export function gtcVersion(visitor) {
  let gtcVer;
  if (visitor['gtc'] === undefined) {
    gtcVer = undefined;
  } else {
    gtcVer = visitor['gtc']['version'] ?? undefined;
  }

  return gtcVer;
}
