/**
 * Real Google reviews from the Pro Drain Cleaning Google Business Profile
 * (knowledge graph id /g/11xlz_bkh1, maps cid 18152365956177610301).
 * Copied word for word on 14 Dec 2026. Names shortened to first name + last
 * initial. Never edit the wording, never add a review that is not on the
 * profile, and never add Review / AggregateRating schema for these (Google
 * ignores self-serving review markup and the site rules forbid it).
 *
 * Profile at capture: 4.2 stars, 33 reviews (26 five-star, 1 four-star,
 * 6 one-star). Update GOOGLE_RATING and GOOGLE_REVIEW_COUNT when it changes.
 */

export const GOOGLE_MAPS_URL = 'https://www.google.com/maps?cid=18152365956177610301';
export const GOOGLE_RATING = '4.2';
export const GOOGLE_REVIEW_COUNT = 33;

export interface GoogleReview {
  id: string;
  name: string;
  text: string;
}

export const googleReviews: Record<string, GoogleReview> = {
  avery: {
    id: 'avery',
    name: 'Avery R.',
    text: 'Absolutely phenomenal service. Called on a SATURDAY and they were there in less than 2 hours!!! Charged a fair price, AND managed to snake and clear a drain that 3 other plumbing companies told me the pipe had collapsed and that I had to cut open my wall and replace a section of pipe. This guy had it snaked and running like a dream in less than an hour!!!',
  },
  curtis: {
    id: 'curtis',
    name: 'Curtis V.',
    text: 'I thought for sure I had a collapsed pipe! Had to try a few different things, but he got a 4” slug about 3ft long to break loose and flushed it out. Wouldn’t have believed it if I didn’t see it myself! Ran the camera through just to show me the pipe was good as new again, cleaned up, and away he went off to the next job. Highly recommend this service!',
  },
  troy: {
    id: 'troy',
    name: 'Troy D.',
    text: 'Came out same day within a few hours and cleaned our sewer drain that was full of tree roots. Will have them come back out to install a sewer back up valve in a few months.',
  },
  khk: {
    id: 'khk',
    name: 'K. H.',
    text: 'Was upfront with estimate pricing and the job was as quoted. Was able to get a same day appointment. Arrived on time and had the drain unclogged within 30 minutes. Pleasant and polite, would definitly call them for more jobs in the Spring!',
  },
  bryan: {
    id: 'bryan',
    name: 'Bryan B.',
    text: 'Emergency call…said they would be there within an hour. Showed up 30 mins later. Managed to unclog the drain within 30 mins. Got the job done, with a few laughs!',
  },
  nicole: {
    id: 'nicole',
    name: 'Nicole L.',
    text: 'Manny was great! Arrived when he said he would, was quick and efficient and fair with price. He explained what he was doing and why. Would recommend!',
  },
  mario: {
    id: 'mario',
    name: 'Mario P.',
    text: 'Great service! He arrived on time on a Saturday afternoon, was respectful and honest. Assessed the situation and got right to work. The clog was fixed in less than 30 mins! Would highly recommend and will have him back for other plumbing work!',
  },
  phresh: {
    id: 'phresh',
    name: 'P. P.',
    text: 'snaked the main line and cleaned all the way to the city main line. cleared a blocked drain 75+ feet  away from my house and gave me info on what to tell the city because the lines were showing signs of degradation. Well informed',
  },
  grace: {
    id: 'grace',
    name: 'Grace M.',
    text: 'Thank you to you guys for coming in an about an hour to help us in an absolutely dire situation. They were swift, efficient, and knowledgeable. They even gave us good advice and gave us suggestions for preventing it in the future.',
  },
  cory: {
    id: 'cory',
    name: 'Cory F.',
    text: 'He came out late on a Sunday afternoon. Very knowledgable and friendly. Quick to fix the problem. Would highly recommend.',
  },
  caroline: {
    id: 'caroline',
    name: 'Caroline B.',
    text: 'Great service. Came within a few hours of me calling. Very knowledgeable and will be back for future work at the end of the month. Thank you!',
  },
  laura: {
    id: 'laura',
    name: 'Laura L.',
    text: 'Great job, showed up within a couple hours and explained what he was doing . Very nice guy and will use him again.',
  },
};

/** Which reviews each page shows (all are 5-star reviews from the profile). */
export const reviewSets = {
  home: ['avery', 'curtis', 'troy', 'khk', 'bryan', 'nicole'],
  drain: ['khk', 'avery', 'mario'],
  emergency: ['bryan', 'grace', 'cory'],
  sewer: ['troy', 'phresh', 'curtis'],
  sump: ['caroline', 'laura', 'mario'],
  plumbing: ['mario', 'avery'],
  commercial: ['curtis', 'grace'],
  basement: ['khk', 'troy'],
  sumpInstall: ['caroline', 'cory'],
  cost: ['khk', 'nicole'],
  emergencyGuide: ['bryan', 'grace'],
} as const;
