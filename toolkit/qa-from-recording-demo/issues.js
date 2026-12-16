/* Sample page for a made-up app. Sprig, its recording and every finding below are made up. */
window.QA = {
  app: 'Sprig',
  build: 'build 42',
  date: "Dec '26",
  runId: 'sprig-sample',
  static: true,
  intro: [
    "Sprig and everything on this page are invented, and the pictures of today's screen are drawn.",
    '7 issues: 4 from the notes and 3 found in the recording. One duplicates an open issue.'
  ]
};

window.ISSUES = [
  {
    id: 'q01', area: 'Adding a plant', title: 'Fill in the watering interval from the species', src: 'you',
    problem: 'The form asks for "Water every (days)" and most people do not know the number. Two of the test plants were saved with the field empty, so no reminder was ever set for them.',
    change: 'Suggest the interval as soon as the species is chosen, and let the user change it.',
    shots: [['today-add.png', 'Today (drawn): the Add a plant form with six fields, "Water every (days)" empty and Save at the end']],
    opts: [
      { k: 'A', name: 'Species search', line: 'Typing the species lists matches and fills in the interval, shown as a suggestion.', m: ['o-species'], rec: true },
      { k: 'B', name: 'Three presets', line: 'Thirsty, Average or Dry sets the interval. No species needed.', m: ['o-presets'], rec: false },
      { k: 'C', name: 'Photo of the plant', line: 'A photo identifies the plant and suggests the interval. Falls back to typing.', m: ['o-photo'], rec: false }
    ],
    counter: 'A species list needs upkeep and will miss uncommon plants. Presets cover most people with no data to maintain.',
    draft: [
      '# Fill in the watering interval from the species',
      '',
      '## Summary',
      '',
      'Suggest "Water every N days" as soon as the species is chosen, so a plant is never saved without a reminder.',
      '',
      '## Problem / user need',
      '',
      "In build 42 (Dec '26) the \"Water every (days)\" field starts empty and most people do not know the number. Two test plants were saved without it, so no reminder exists for them.",
      '',
      'Evidence: Recording 1 at 0:27 (frame r1-t0027.jpg in the run folder) shows the empty field. The two saved plants come from note 1.',
      '',
      '## Desired behavior',
      '',
      '- Choosing a species fills the interval with a suggestion and says it is a suggestion.',
      '- The user can still edit the number.',
      '',
      '## Success metric',
      '',
      'A plant saved after choosing a listed species always has an interval.'
    ].join('\n')
  },
  {
    id: 'q02', area: 'Adding a plant', title: 'Keep Save visible while the keyboard is open', src: 'found',
    problem: 'With the keyboard open on the Notes field, the Save button at the end of the form sits under the keyboard. The user has to close the keyboard before Save can be tapped.',
    fix: {
      plain: 'Keep Save on screen while the keyboard is open, in a bar that rides on top of the keyboard.',
      tech: 'In `src/screens/AddPlant.tsx:88` Save is the last child of the form\'s ScrollView, and the screen does not move for the keyboard, so the keyboard covers it. Lead for the engineer: move Save out of the ScrollView into a footer, and wrap the screen in a KeyboardAvoidingView (behavior "padding" on iOS) so the footer rides above the keyboard. For option B (Save in the top bar), move the button to the right side of the header instead.'
    },
    shots: [['today-keyboard.png', 'Today (drawn): the Notes field is open and the keyboard covers the place where Save sits']],
    opts: [
      { k: 'A', name: 'Save bar above the keyboard', line: 'A fixed bar with Save rides on top of the keyboard.', m: ['o-savebar'], rec: true },
      { k: 'B', name: 'Save in the top bar', line: 'Save moves to the top right, where it stays on screen.', m: ['o-savetop'], rec: false }
    ],
    counter: 'A shorter form would fit above the keyboard, so this may need no fix of its own.',
    draft: [
      '# Keep Save visible while the keyboard is open',
      '',
      '## Summary',
      '',
      'On the Add a plant form the keyboard hides the Save button, so the user closes the keyboard to save.',
      '',
      '## Problem / user need',
      '',
      "Seen in build 42 (Dec '26). Evidence: Recording 1 at 0:41 (frame r1-t0041.jpg in the run folder) shows the Notes field focused and no Save on screen.",
      '',
      '## Steps to reproduce',
      '',
      '- Open Add a plant and fill in a name.',
      '- Tap the Notes field so the keyboard opens.',
      '- Look for Save.',
      '',
      '## Actual and expected',
      '',
      '- Actual: Save is under the keyboard. The user closes the keyboard to reach it.',
      '- Expected: Save stays visible and tappable while the keyboard is open.',
      '',
      '## Desired behavior',
      '',
      '- Save is in a bar above the keyboard whenever a field has focus.',
      '',
      '## Feasibility notes',
      '',
      '- `src/screens/AddPlant.tsx:88`: Save is the last child of the ScrollView. A footer outside the ScrollView plus a KeyboardAvoidingView is a lead. For option B (Save in the top bar), move the button to the right side of the header. The engineer chooses the implementation.',
      '',
      '## Success metric',
      '',
      'With the keyboard open on any field, Save is on screen and one tap submits the form.'
    ].join('\n')
  },
  {
    id: 'q03', area: 'Today list', title: 'A plant watered just after midnight is due again at 7 am', src: 'you',
    problem: 'A plant watered just after midnight comes back on the Today list a day early. The notes say: "I watered the basil at 12:30 at night and it was on my list again at 7 am." The recording does not show it, so there is no picture. Basil is set to water every day. Watered at 12:30 on Tuesday morning, it should next be due on Wednesday. The app files that watering under Monday, so it shows Basil as due on Tuesday at 7 am. The app counts days on world time (UTC). The phone\'s own clock is an hour ahead of it.',
    fix: {
      plain: 'Use the date on the phone\'s own clock for the day of a watering. A watering at 12:30 on Tuesday morning counts as Tuesday, so a plant that needs water every day is next due on Wednesday.',
      tech: 'In `src/schedule/watering.ts:41`, `dayKey()` returns `date.toISOString().slice(0, 10)`, which is the date in UTC. On a phone set to UTC+1, 00:30 on Tuesday is 23:30 on Monday in UTC, so the key is Monday and `nextDue` is Monday plus 1 day, which is Tuesday. The Today filter in `src/screens/Today.tsx:27` (`dueKey <= dayKey(now)`) then lists the plant at 07:00 on Tuesday. Lead for the engineer: build the key in the phone\'s time zone, for example with `format(date, "yyyy-MM-dd")` from date-fns. Test: set the zone to Europe/Vienna, water a plant with a 1 day interval at 00:30 on a Tuesday and expect `nextDue` to be Wednesday. On today\'s code it returns Tuesday, so the test fails before the fix. West of UTC the error runs the other way: set the zone to America/New_York and water the plant at 20:30 on a Monday, which is 01:30 on Tuesday in UTC. The key is Tuesday, `nextDue` is Wednesday, and a daily plant skips a day. Expect Tuesday. Day keys already stored stay as they are.'
    },
    shots: [],
    opts: [
      { k: 'A', name: "Use the phone's own day", line: "The day of a watering is the date on the phone's clock. A watering at 12:30 on Tuesday counts as Tuesday.", m: [], rec: true },
      { k: 'B', name: 'Save the watering as a plain date', line: 'Store the day as a date with no time of day, so no time zone is involved after the watering is saved.', m: [], rec: false }
    ],
    counter: 'The fix changes how new waterings are filed. The day keys already stored for old waterings stay as they are, or a migration has to rewrite them.',
    draft: [
      '# A plant watered just after midnight is due again at 7 am',
      '',
      '## Summary',
      '',
      'A watering just after midnight is filed under the day before, so a daily plant is due again the same morning.',
      '',
      '## Problem / user need',
      '',
      "Reported in the notes of the build 42 QA pass (Dec '26), note 2: \"I watered the basil at 12:30 at night and it was on my list again at 7 am.\" Evidence: the notes only. The recording does not show it.",
      '',
      '## Steps to reproduce',
      '',
      '- Set the phone\'s time zone to Europe/Vienna.',
      '- Add Basil with "Water every 1 day".',
      '- Mark it watered at 00:30 on a Tuesday.',
      '- Open Today at 07:00 the same Tuesday.',
      '',
      '## Actual and expected',
      '',
      '- Actual: Basil is listed as due on Tuesday.',
      '- Expected: Basil is next due on Wednesday.',
      '',
      '## Desired behavior',
      '',
      "- The day of a watering is the date on the phone's clock.",
      '- A test covers a watering at 00:30 in Europe/Vienna and one at 20:30 in America/New_York, each with a 1 day interval, and fails on today\'s code.',
      '- Day keys already stored for old waterings stay as they are.',
      '',
      '## Feasibility notes',
      '',
      '- `src/schedule/watering.ts:41`: `dayKey()` uses `toISOString().slice(0, 10)`, the date in UTC.',
      '- `src/screens/Today.tsx:27`: the filter compares that key with the key of now.',
      '',
      '## Success metric',
      '',
      'A plant with a 1 day interval watered at 00:30 is next due the following day, never the same morning.'
    ].join('\n')
  },
  {
    id: 'q04', area: 'Today list', title: 'Show late plants apart from the ones due today', src: 'found',
    problem: 'The Today list uses the same word for a plant that is late and one that is due today. Fern is two days late, Basil is one day late and Monstera is due today, and all three rows say "Water".',
    change: 'Make lateness visible at a glance, without scaring the user.',
    shots: [['today-home.png', 'Today (drawn): Fern, Basil and Monstera all say "Water", Peace lily says "In 3 days"']],
    opts: [
      { k: 'A', name: 'Two sections', line: 'A "Late" group above "Due today", with the days late on each row.', m: ['o-sections'], rec: true },
      { k: 'B', name: 'Label on each row', line: 'One list, each late row says how many days late in its second line.', m: ['o-labels'], rec: false },
      { k: 'C', name: 'Summary card', line: 'A card on top says how many are late and waters them all in one tap.', m: ['o-summary'], rec: false }
    ],
    counter: 'Plants forgive a day or two. Marking them as late may make users feel behind and open the app less.',
    draft: [
      '# Show late plants apart from the ones due today',
      '',
      '## Summary',
      '',
      'Late plants and plants due today look the same on the Today list.',
      '',
      '## Problem / user need',
      '',
      "In build 42 (Dec '26) Fern (two days late), Basil (one day late) and Monstera (due today) all say \"Water\". Evidence: Recording 1 at 0:12 (frame r1-t0012.jpg in the run folder). The plant pages at 0:15 and 0:18 show the days late.",
      '',
      '## Desired behavior',
      '',
      '- Late plants are grouped first, with the days late on each row.',
      '- Today and late differ in colour and in words.',
      '',
      '## Success metric',
      '',
      'A user can tell from the Today list alone which plants are late and by how many days.'
    ].join('\n')
  },
  {
    id: 'q05', area: 'Today list', title: 'Add a snooze for one day', src: 'you',
    problem: 'The user wants to push a plant to tomorrow when the soil is still wet. The notes ask for a snooze button.',
    dup: 'https://github.com/example/sprig/issues/38',
    shots: [], opts: [],
    counter: 'Already requested and open, so the right step is a vote on that issue.',
    draft: ''
  },
  {
    id: 'q06', area: 'Reminders', title: 'Say which plants the reminder is about', src: 'you',
    problem: 'The notification reads "Time to water" and does not say which plant. The user has to open the app to find out, and the notes say it was ignored twice.',
    change: 'Put the plant names, or at least the count, in the notification itself.',
    shots: [['today-notif.png', 'Today (drawn): the notification says only "Time to water"']],
    opts: [
      { k: 'A', name: 'Name the plants', line: '"Water 3 plants: Monstera, Fern, Basil." One notification a day.', m: ['o-names'], rec: true },
      { k: 'B', name: 'One per room', line: 'A notification for each room, so you can act room by room.', m: ['o-rooms'], rec: false },
      { k: 'C', name: 'A weekly plan each morning', line: 'One digest at 8:00 with today and the days ahead, no daily nudge.', m: ['o-digest'], rec: false }
    ],
    counter: 'More notifications is what makes people switch reminders off. One line a day is the safe floor.',
    draft: [
      '# Say which plants the reminder is about',
      '',
      '## Summary',
      '',
      'Name the plants in the daily notification, so the user knows what to water without opening the app.',
      '',
      '## Problem / user need',
      '',
      "In build 42 (Dec '26) the daily notification says only \"Time to water\". Evidence: Recording 1 at 1:20 (frame r1-t0080.jpg in the run folder). Note 4 says it was ignored twice for that reason.",
      '',
      '## Desired behavior',
      '',
      '- The text names up to three plants, then "and 2 more".',
      '- One notification a day, as now.',
      '',
      '## Success metric',
      '',
      'The notification text alone tells the user which plants are due.'
    ].join('\n')
  },
  {
    id: 'q07', area: 'Reminders', title: 'Give the reminder time its own row', src: 'found', later: 1,
    problem: 'On Settings the switch and the time share one row, so the time looks like part of the switch.',
    shots: [['today-settings.png', 'Today (drawn): the time and the switch side by side in one row']],
    opts: [
      { k: 'A', name: 'Two rows', line: 'The switch is one row, the time is the row below it.', m: ['o-rows'], rec: true },
      { k: 'B', name: 'Time appears when the switch is on', line: 'The time row only shows while reminders are on.', m: ['o-reveal'], rec: false }
    ],
    counter: 'It works today and nobody asked. Low value for its cost.',
    draft: [
      '# Give the reminder time its own row',
      '',
      '## Summary',
      '',
      'Put the reminder switch and the reminder time in separate rows on Settings.',
      '',
      '## Problem / user need',
      '',
      "In build 42 (Dec '26) the switch and the time share one row. Evidence: Recording 1 at 1:03 (frame r1-t0063.jpg in the run folder).",
      '',
      '## Desired behavior',
      '',
      '- Switch and time are separate rows.',
      '',
      '## Success metric',
      '',
      'The time row can be tapped without touching the switch.'
    ].join('\n')
  }
];
