// ──────────────────────────────────────────────────────────────
// EDIT ME: Educational Tour content.
// Put image files in public/tour/photos/ and public/tour/certificates/
// Put journal .txt files in public/tour/journals/
// ──────────────────────────────────────────────────────────────

export const tourInfo = {
  title: 'Educational Tour',
  subtitle: 'Davao Educational Tour, 2026', 
}

// Photos, grouped by place visited.
// src paths start with /tour/photos/ (the file lives in public/tour/photos/)
export const places = [
  {
    name: 'Jairosoft Inc.', // EDIT ME
    date: 'Dec 16, 2026',
    description: 'Jairosoft Inc. is a software engineering and IT consulting company based in Davao City.',
    photos: [
      // { src: '/tour/photos/place1-1.jpg', caption: '[Caption]' },
    ],
  },
  {
    name: '[Place 2]',
    date: '[Date]',
    description: '[One or two formal sentences about this stop.]',
    photos: [],
  },
]

// Journals: one entry per .txt file in public/tour/journals/
export const journals = [
  { title: 'Day 1', file: '/tour/journals/day-1.txt', date: '[Date]' },
  { title: 'Day 2', file: '/tour/journals/day-2.txt', date: '[Date]' },
  { title: 'Day 3', file: '/tour/journals/day-3.txt', date: '[Date]' },
]

// Certificates: set image to a path once you have the file,
// e.g. '/tour/certificates/participation.jpg'. null shows a placeholder.
export const certificates = [
  { title: 'Certificate of Participation', image: null },
  { title: 'Certificate of Attendance', image: null },
]