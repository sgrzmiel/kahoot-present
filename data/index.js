/* Segment registry for the picker + headers. One entry per segment; the full content lives in data/<id>.js. */
window.PRESENT = window.PRESENT || {};
PRESENT.version = 1;
PRESENT.pickerTitle = 'Make learning *awesome*.';
PRESENT.pickerLine = 'Choose who you are presenting to.';
PRESENT.index = [
  {
    id: 'k12', short: 'K-12', audience: 'K-12', product: 'Kahoot!+ and Kahoot! EDU',
    line: 'The all-in-one toolkit for educators.',
    lockup: { src: 'svg/logos/kahoot-plus-lockup-light-bg.svg', alt: 'Kahoot!+', src2: 'svg/logos/kahoot-edu-lockup-light-bg.svg', alt2: 'Kahoot! EDU' },
    visual: { type: 'img', src: 'figma/lecture-mode-pin-answer-two-phones', alt: '' }
  },
  {
    id: 'hed', short: 'Higher Ed', audience: 'Higher education', product: 'Kahoot! 360 Education',
    line: 'The engaging learning platform for students, faculty and staff.',
    lockup: { src: 'svg/logos/kahoot-360-lockup-light-bg.svg', alt: 'Kahoot! 360 Education', suffix: 'Education' },
    visual: { type: 'img', src: 'hed26/platform-montage', alt: '' }
  },
  {
    id: 'biz', short: 'Business', audience: 'Business', product: 'Kahoot! 360',
    line: 'The workforce engagement platform.',
    lockup: { src: 'svg/logos/kahoot-360-lockup-light-bg.svg', alt: 'Kahoot! 360' },
    visual: { type: 'img', src: 'figma/biz-presentation-wordcloud-qa', frame: true, alt: '' }
  }
];
