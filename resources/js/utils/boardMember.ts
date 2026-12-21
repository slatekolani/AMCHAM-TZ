/**
 * Board titles are entered as "Board Member | Country Director, DHL Tanzania" — split so the
 * seat and the organisation can be typeset differently everywhere a board member is rendered.
 *
 * Some records carry no separator. A short one ("Executive Director") is a seat, but a long
 * one ("Public Policy Manager for East and Horn of Africa, Meta Inc.") is really an
 * organisation line — setting that in the seat's uppercase crimson would shout.
 */
const SEAT_MAX_LENGTH = 32;

/** Job title and company are typed with a natural comma ("Country Director, DHL Tanzania") but
 *  render with the same pipe separator as the seat, so only the first comma is swapped. */
function pipeSeparate(org: string): string {
    const commaIndex = org.indexOf(',');
    if (commaIndex === -1) return org;
    return `${org.slice(0, commaIndex).trim()} | ${org.slice(commaIndex + 1).trim()}`;
}

export function splitTitle(roleTitle: string): { seat: string | null; org: string | null } {
    const [first, ...rest] = roleTitle.split('|').map((part) => part.trim());

    if (rest.length > 0) {
        return { seat: first, org: pipeSeparate(rest.join(' | ')) };
    }

    return first.length > SEAT_MAX_LENGTH ? { seat: null, org: pipeSeparate(first) } : { seat: first, org: null };
}

export function initials(name: string): string {
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('');
}
