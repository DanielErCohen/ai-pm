/* Sample page for an invented app. Sprig, its recording and every finding below are made up. */
window.QA = {
  app: 'Sprig, an invented sample',
  build: 'build 42',
  date: "Dec '26",
  runId: 'sprig-sample',
  static: true,
  intro: [
    'Sprig is an invented plant-watering app. The recording, the notes and every finding on this page are made up to show what the skill produces.',
    '7 issues: 4 come from the notes and 3 were found in the frames. One duplicates an open issue.',
    'Two questions were asked before this page was built. The questions, the answers and the notes are in notes.md beside this page.',
    'There is no real recording here, so "Today" is a drawn mock too. In a real run it is a frame from your recording.'
  ]
};

window.ISSUES = [
  {
    id: 'q01', area: 'Adding a plant', title: 'Fill in the watering interval from the species', src: 'you',
    problem: 'The form asks for "Water every (days)" and most people do not know the number. Two of three test plants were saved with an empty field, so no reminder was ever set.',
    change: 'Suggest the interval as soon as the species is chosen, and let the user change it.',
    shots: [['today-add.png', 'Drawn mock of today: six fields, the interval empty']],
    opts: [
      { k: 'A', name: 'Species search', line: 'Typing the species lists matches and fills in the interval, shown as a suggestion.', m: ['o-species'], rec: true },
      { k: 'B', name: 'Three presets', line: 'Thirsty, Average or Dry sets the interval. No species needed.', m: ['o-presets'], rec: false },
      { k: 'C', name: 'Photo of the plant', line: 'A photo identifies the plant and suggests the interval. Falls back to typing.', m: ['o-photo'], rec: false }
    ],
    counter: 'A species list needs upkeep and will miss uncommon plants. Presets cover most people with no data to maintain.',
    draft: '# Fill in the watering interval from the species\n\n## Summary\n\nSuggest "Water every N days" when the species is chosen.\n\n## Problem\n\nIn build 42 the "Water every (days)" field starts empty and 2 of 3 plants were saved without it, so no reminder exists for them.\n\n## Desired behaviour\n\n- Choosing a species fills the interval with a suggestion and says it is a suggestion.\n- The user can still edit the number.\n- A species not in the list leaves the field empty with the hint "Most houseplants: 7 days".\n\n## Options drawn\n\nA species search (recommended), B three presets, C photo.\n\n## Strongest counter\n\nA species list needs upkeep; presets need none.'
  },
  {
    id: 'q02', area: 'Adding a plant', title: 'Keep Save visible while the keyboard is open', src: 'found',
    problem: 'With the keyboard open on the Notes field, the Save button sits under the keyboard. The user has to close the keyboard first, and the user tapped around for it before closing the keyboard.',
    shots: [['today-keyboard.png', 'Drawn mock of today: Save is under the keyboard']],
    opts: [
      { k: 'A', name: 'Save bar above the keyboard', line: 'A fixed bar with Save rides on top of the keyboard.', m: ['o-savebar'], rec: true },
      { k: 'B', name: 'Save in the top bar', line: 'Save moves to the top right, where it stays on screen.', m: ['o-savetop'], rec: false }
    ],
    counter: 'The form is short enough to fit once the species fills in the interval (see the first issue), so this may need no fix by itself.',
    draft: '# Keep Save visible while the keyboard is open\n\n## Problem\n\nOn the Add a plant form the Save button is covered by the keyboard when Notes has focus.\n\n## Desired behaviour\n\n- Save is visible and tappable whenever a field has focus.\n\n## Options drawn\n\nA bar above the keyboard (recommended), B Save in the top bar.\n\n## Strongest counter\n\nA shorter form may remove the problem.'
  },
  {
    id: 'q03', area: 'Today list', title: 'A plant watered late at night is due again in the morning', src: 'you',
    problem: 'From the notes: "I watered the fern at 11 pm and it was on my list again at 7 am." The recording does not show it, so there is no picture. The code shows why: the next due date is counted in hours from the time you tapped, but the list compares calendar days.',
    fix: {
      plain: 'Count the next watering from the day you watered, not from the minute. A plant watered at 11 pm on Monday with a 3-day interval is due on Thursday, whatever the time.',
      tech: 'In scheduleNext() in watering.ts, replace addHours(wateredAt, interval * 24) with addDays(startOfDay(wateredAt), interval). The Today list filters on startOfDay(due) <= startOfDay(now), so it then agrees with the due date. Add a test for a watering at 23:30.'
    },
    shots: [],
    opts: [
      { k: 'A', name: 'Count whole days', line: 'Due date is the watering day plus the interval. Time of day is ignored.', m: [], rec: true },
      { k: 'B', name: 'Count whole days, with a 4 am day start', line: 'Same, but a watering before 4 am counts as the day before. Fits people who water late.', m: [], rec: false }
    ],
    counter: 'The mismatch only shows for waterings after about 8 pm, so few people meet it.',
    draft: '# A plant watered late at night is due again in the morning\n\n## Problem\n\nA fern watered at 11 pm shows as due at 7 am the next day. Reported in the notes of the build 42 QA pass; not in the recording.\n\n## Cause\n\n`scheduleNext()` in `watering.ts` adds `interval * 24` hours to the watering time. The Today list compares calendar days.\n\n## Desired behaviour\n\n- Next due date is `startOfDay(wateredAt) + interval` days.\n- A test covers a watering at 23:30.\n\n## Strongest counter\n\nOnly late-evening waterings are affected.'
  },
  {
    id: 'q04', area: 'Today list', title: 'Show late plants apart from the ones due today', src: 'found',
    problem: 'A plant two days late looks the same as one due today: every row says "Water". The user watered the wrong plant first in the recording.',
    change: 'Make lateness visible at a glance, without scaring the user.',
    shots: [['today-home.png', 'Drawn mock of today: four rows, all say "Water"']],
    opts: [
      { k: 'A', name: 'Two sections', line: 'A "Late" group above "Due today", with the days late on each row.', m: ['o-sections'], rec: true },
      { k: 'B', name: 'Label on each row', line: 'One list, each late row says how many days late in its second line.', m: ['o-labels'], rec: false },
      { k: 'C', name: 'Summary card', line: 'A card on top says how many are late and waters them all in one tap.', m: ['o-summary'], rec: false }
    ],
    counter: 'Plants forgive a day or two. Marking them as late may make users feel behind and open the app less.',
    draft: '# Show late plants apart from the ones due today\n\n## Problem\n\nLate and due-today plants look the same on the Today list in build 42.\n\n## Desired behaviour\n\n- Late plants are grouped first, with the days late on each row.\n- Today and late use different colours and different words, not colour alone.\n\n## Options drawn\n\nA two sections (recommended), B row labels, C summary card.\n\n## Strongest counter\n\nLate markers can feel like blame.'
  },
  {
    id: 'q05', area: 'Today list', title: 'Add a snooze for one day', src: 'you',
    problem: 'The user wants to push a plant to tomorrow when the soil is still wet. The notes ask for a snooze button.',
    dup: 'https://github.com/example/sprig/issues/38',
    shots: [], opts: [],
    counter: 'Already requested and open, so this is a vote on that issue, not a new one.',
    draft: ''
  },
  {
    id: 'q06', area: 'Reminders', title: 'Say which plants the reminder is about', src: 'you',
    problem: 'The notification reads "Time to water". The user has to open the app to learn which plant. With six plants they ignored the notification twice.',
    change: 'Put the plant names, or at least the count, in the notification itself.',
    shots: [['today-notif.png', 'Drawn mock of today: "Time to water"']],
    opts: [
      { k: 'A', name: 'Name the plants', line: '"Water 3 plants: Monstera, Fern, Basil." One notification a day.', m: ['o-names'], rec: true },
      { k: 'B', name: 'One per room', line: 'A notification for each room, so you can act room by room.', m: ['o-rooms'], rec: false },
      { k: 'C', name: 'A weekly plan each morning', line: 'One digest of the week at 8:00, no daily nudge.', m: ['o-digest'], rec: false }
    ],
    counter: 'More notifications is what makes people switch reminders off. One line a day is the safe floor.',
    draft: '# Say which plants the reminder is about\n\n## Problem\n\nThe daily notification says only "Time to water" in build 42.\n\n## Desired behaviour\n\n- The text names up to three plants, then "and 2 more".\n- One notification a day, as now.\n\n## Options drawn\n\nA names (recommended), B per room, C weekly digest.\n\n## Strongest counter\n\nMore notifications lead people to turn reminders off.'
  },
  {
    id: 'q07', area: 'Reminders', title: 'Give the reminder time its own row', src: 'found', later: 1,
    problem: 'On Settings the switch and the time share one row. The time looks like part of the switch, and one tap target is hard to hit with a thumb.',
    shots: [['today-settings.png', 'Drawn mock of today: switch and time in one row']],
    opts: [
      { k: 'A', name: 'Two rows', line: 'The switch is one row, the time is the row below it.', m: ['o-rows'], rec: true },
      { k: 'B', name: 'Time appears when the switch is on', line: 'The time row only shows while reminders are on.', m: ['o-reveal'], rec: false }
    ],
    counter: 'Nobody asked for it, and it works. Low value for its cost.',
    draft: '# Give the reminder time its own row\n\n## Problem\n\nThe switch and the time share one row on Settings in build 42.\n\n## Desired behaviour\n\n- Switch and time are separate rows, each at least 44 pt high.\n\n## Strongest counter\n\nIt works today and nobody asked.'
  }
];
