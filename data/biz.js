/* Business - Kahoot! 360.
   Copy: present/copy/biz.md (source: the Kahoot! 360 work section of decks/k12-2027.pdf, S98-S112; 360 Education slides
   cited where the work section is silent). Converted from data/biz.draft.json. Schema: present/README.md.
   Images: biz/* = masters from decks/k12-2027.pptx (img-src/biz); live/* = fresh UI shots from a live demo account
   (preferred over soft deck UI); biz26/customers = 2026 logo wall (the 2027 deck has none; see copy/biz.md "To confirm" 7).
   Live-text numbers only: 97% of the Fortune 500, 2× certification pass rate*, 64% reduction in staff accidents* (S87).
   Left out on purpose (copy/biz.md): 53% (label disagrees across decks), 37% (Gallup, not a Kahoot! result),
   frontline and departments (not in the 2027 deck), the baked "Kahoot! AI" pill images. */
(window.PRESENT = window.PRESENT || {}).segments = window.PRESENT.segments || {};
PRESENT.segments.biz = {
  id: 'biz',
  product: 'Kahoot! 360',
  tagline: 'The workforce engagement platform.',
  sections: [
    {
      id: 'presentations', tab: 'Presentations', eyebrow: 'Presentations',
      tile: { size: 'l', title: 'Keep your slides.\nLose the monologue.',
        visual: { type: 'img', src: 'tiles/biz-presentations', alt: 'Presentation with join code and live Q&A on the host screen, plus a phone' } },
      beats: [
        { layout: 'split', bleed: true, wide: true,
          title: 'Keep your slides.\n*Lose the monologue.*',
          body: 'Turn presentations, meetings and events into two-way experiences.',
          visual: { type: 'img', src: 'biz/presentation-slides-collage', style: 'top:4%;bottom:4%;left:-8%;right:0', pos: 'right center', alt: 'Presentation slides with live polls, word clouds and results in between' } },
        { layout: 'split', side: 'right', eyebrow: 'Synced slides',
          title: 'Keep the slides\n*you already have*.',
          body: 'Start from Google Slides, PowerPoint or a PDF. Add questions where the audience should speak up.',
          visual: { type: 'img', src: 'live/import-slides-2', style: 'inset:10% 0', shadow: true, alt: 'A Q1 All-Hands PDF imported as slides' } },
        { layout: 'split', wide: true, eyebrow: 'Speaker toolkit',
          title: 'Give speakers *confidence*.',
          body: 'Presenter view: the slide, speaker notes, a timer and audience questions.',
          visual: { type: 'img', src: 'live/speaker-notes-1', style: 'inset:4% 0', alt: 'Speaker notes next to a poll slide in the editor' } },
        { layout: 'split', side: 'right', eyebrow: 'Q&A',
          title: 'Turn your audience into\n*active participants*.',
          body: 'Questions arrive from the room, get upvoted and are answered live.',
          visual: { type: 'img', src: 'figma/biz-presentation-quiz-qa', frame: true, alt: 'Audience questions with upvotes beside a live scenario question' } },
        { eyebrow: 'Events', layout: 'split', wide: true,
          title: 'From keynote *to breakout*.',
          body: 'Sync your slides, collect ideas from everyone, read the report afterwards.',
          visual: { type: 'img', src: 'biz/photo-presenter-poll-audience', style: 'inset:10% 4%', alt: 'A presenter with live poll results on the screen behind her' } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Templates',
          title: 'Start from an *event template*.',
          body: 'Event energizer, pre-event survey, team awards ceremony, event feedback survey.',
          visual: { type: 'img', src: 'biz/templates-events-2rows', style: 'inset:6% 0', alt: 'Event templates: end-of-year event, team awards ceremony, event energizer, pre-event survey' } }
      ]
    },
    {
      id: 'workshops', tab: 'Workshops', eyebrow: 'Workshops',
      tile: { size: 's', title: 'Every idea on screen.\nThen a decision.',
        visual: { type: 'img', src: 'tiles/biz-workshops', alt: 'Live poll results on the big screen and a phone' } },
      beats: [
        { layout: 'split', bleed: true, wide: true,
          title: 'Every idea, *on one screen*.',
          body: 'Word clouds and brainstorms in the room. Decide together, then follow up.',
          visual: { type: 'img', src: 'biz/photo-staff-meeting-brainstorm', style: 'inset:10% 0 10% -4%', alt: 'A team discussing brainstorm answers on a big screen' } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Word clouds and brainstorms',
          title: 'What the room thinks, *at a glance*.',
          body: 'See what the whole room thinks and let the strongest ideas rise.',
          visual: { type: 'img', src: 'figma/word-cloud-company-culture', style: 'inset:6% 0', alt: 'A live word cloud: what word describes our company culture?' } },
        { layout: 'split', eyebrow: 'Reports',
          title: 'Turn insights *into action*.',
          body: 'The report keeps every answer: players, kahoots, questions and time.',
          visual: { type: 'img', src: 'biz/report-session-stats', style: 'inset:20% 6%', alt: 'Session report: players, kahoots, questions and time' } },
        { eyebrow: 'Polls & surveys', layout: 'split', wide: true,
          title: 'Ask the room. *Get answers.*',
          body: 'Live polls in the room. Surveys and NPS afterwards.',
          visual: { type: 'img', src: 'live/live-poll-1', style: 'inset:6% 0', alt: 'A live poll on the host screen: how confident are you about our 2027 roadmap?' } },
        { layout: 'split', side: 'right', eyebrow: 'Surveys and NPS',
          title: 'Measure satisfaction *over time*.',
          body: 'Gather feedback asynchronously, after the session.',
          visual: { type: 'img', src: 'biz/photo-laptop-nps-question', style: 'inset:12% 4%', alt: 'An NPS question on a laptop' } }
      ]
    },
    {
      id: 'kahoot-ai', tab: 'Kahoot! Assistant', eyebrow: 'Kahoot! Assistant',
      tile: { size: 's', title: 'Your material in.\nA kahoot out.',
        visual: { type: 'img', src: 'biz/ai-creator-assistant-panel-ui', alt: 'Kahoot! Assistant: what would you like to create today?' } },
      beats: [
        { layout: 'split', side: 'right', wide: true,
          title: 'Save time with\n*Kahoot! Assistant*.',
          body: 'Turn a topic, policy PDF, slides or website into a session in seconds.',
          visual: { type: 'img', src: 'live/ai-from-slides-detail', style: 'inset:6% 0', alt: 'Create with Kahoot! Assistant from your slides: six slides in, questions out' } },
        { layout: 'split', eyebrow: 'Formats',
          title: 'Formats made *for work*.',
          body: 'Briefings, true or false, workshop, knowledge check and brainstorm.',
          visual: { type: 'img', src: 'live/ai-formats-1', style: 'inset:3% 0', alt: 'Choose your format: quiz, workshop, brainstorm, briefings, onboarding, knowledge check' } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'On every slide',
          title: 'Help on *every slide*.',
          body: 'Autocompletes the question, answers and media. Suggests an image or a follow-up.',
          visual: { type: 'img', src: 'live/editor-assistant-1', style: 'inset:4% 0', alt: 'Kahoot! Assistant panel next to a poll in the editor' } }
      ]
    },
    {
      id: 'training', tab: 'Training', eyebrow: 'Training',
      tile: { size: 's', title: 'Live in the room.\nSelf-paced on the go.',
        visual: { type: 'img', src: 'tiles/biz-training', alt: 'An onboarding course on a phone' } },
      beats: [
        { layout: 'trio',
          title: 'Training people *remember*.',
          items: [
            { img: 'biz/course-card-confidence-clarity', title: 'Courses', text: 'Instructor-led and self-paced, in one course.' },
            { img: 'biz/story-video-office', title: 'Bite-sized stories', text: 'Under 7 minutes each.' },
            { img: 'biz/report-75-correct-ring', title: 'Reporting', text: 'Track progress and retention.' }
          ] },
        { layout: 'split', wide: true, eyebrow: 'Courses',
          title: 'The whole course, *in one place*.',
          body: 'Combine kahoots, documents and stories. Live sessions and self-paced learning.',
          visual: { type: 'img', src: 'live/course-builder-detail', style: 'inset:4% 0', alt: 'A new-hire onboarding course: kahoots and a document in one path' } },
        { layout: 'split', side: 'right', eyebrow: 'Interactive questions',
          title: 'Questions that *involve everyone*.',
          body: 'Interactive questions, from briefings to knowledge checks.',
          visual: { type: 'img', src: 'live/question-types-1', style: 'inset:3% 0', alt: 'Question types: quiz, poll, scale, NPS scale, word cloud, brainstorm and more' } },
        { eyebrow: 'Onboarding', layout: 'split', wide: true,
          title: 'Get new hires *up to speed faster*.',
          body: 'A live welcome, short stories, then a course at their own pace.',
          visual: { type: 'img', src: 'biz/onboarding-agenda-cards-light', style: 'inset:8% 4%', alt: 'Meet the team kahoot, Our mission story and Onboarding document' } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Kahoot! Assistant',
          title: 'An onboarding week,\n*drafted in seconds*.',
          body: 'Describe the week: values, tools, security basics. Kahoot! Assistant drafts the questions.',
          visual: { type: 'img', src: 'live/ai-generate-detail', style: 'inset:6% 0', alt: 'Kahoot! Assistant drafting an onboarding week for new hires' } }
      ]
    },
    {
      id: 'enterprise', tab: 'Enterprise', eyebrow: 'Enterprise',
      tile: { size: 's', title: 'Your brand. Your domain.\nYour rules for AI.',
        visual: { type: 'img', src: 'tiles/biz-enterprise', alt: 'Company branding settings' } },
      beats: [
        { layout: 'split', bleed: true, wide: true,
          title: 'Built for *your IT team*.',
          body: 'Integrations, reporting, SSO, security and branding, in the systems you run.',
          visual: { type: 'img', src: 'biz/branding-settings-laptop', style: 'top:8%;bottom:8%;left:-6%;right:0', alt: 'Branding settings with the Toohak Coffee logo and mobile app preview' } },
        { layout: 'split', side: 'right', eyebrow: 'SCIM and SSO',
          title: 'Sign in with *your company*.',
          body: 'Provision users from your identity provider, sign in with SSO, verify your domain.',
          visual: { type: 'img', src: 'biz/sso-login-idp-ring', style: 'inset:4% 0', alt: 'Login with identity providers including Okta, Ping and Google' } },
        { layout: 'split', eyebrow: 'LMS',
          title: 'Kahoot! *inside your LMS*.',
          body: 'Embed kahoots and bite-sized learning in your workflow, via LTI 1.3.',
          visual: { type: 'img', src: 'biz/lms-integrations-ring', style: 'inset:4% 0', alt: 'Kahoot! with LMS and tool integrations' } },
        { layout: 'split', side: 'right', eyebrow: 'Branding',
          title: 'Your brand, *everywhere*.',
          body: 'Custom branding from kahoots to the employee app.',
          visual: { type: 'img', src: 'biz/branded-app-phone-hand', style: 'inset:4% 0', alt: 'The branded Toohak Coffee employee app on a phone' } }
      ]
    },
    {
      id: 'proof', tab: 'Proof', eyebrow: 'Proof',
      tile: { size: 'f', title: 'The Fortune 500.\nAlready on Kahoot!',
        visual: { type: 'number', value: '97%', label: 'of the Fortune 500', logoList: [
          { src: 'biz/logo-amazon', alt: 'Amazon' },
          { src: 'biz/logo-google', alt: 'Google' },
          { src: 'biz/logo-meta', alt: 'Meta' },
          { src: 'biz/logo-disney', alt: 'Disney' },
          { src: 'biz/logo-coca-cola', alt: 'Coca-Cola' },
          { src: 'biz/logo-ford', alt: 'Ford' },
          { src: 'biz/logo-salesforce', alt: 'Salesforce' },
          { src: 'biz/logo-pg', alt: 'P&G' }
        ] } },
      beats: [
        { layout: 'proof', number: '97%',
          title: 'of the Fortune 500 use Kahoot!',
          stats: [
            { value: '2×', label: 'certification pass rate*' },
            { value: '64%', label: 'reduction in staff accidents*' }
          ],
          footnote: '*Customer results.' },
        { layout: 'proof', eyebrow: 'Customers', cls: 'logos-big',
          title: 'Trusted by *the Fortune 500*.',
          logos: 'biz26/customers', logosAlt: 'Customer logos including HP, Coca-Cola, Shell, Salesforce, Meta, LinkedIn, Samsung, Google, Ford, Disney, Amazon and BMW' }
      ]
    }
  ]
};
