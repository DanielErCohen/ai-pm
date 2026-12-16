/* Phone drawings for the invented sample app (390 x 800 each). The options use the "o-" ids. */
(function () {
  var SB = '<div class="sb"><span>9:41</span><i></i></div>';
  var TABS = function (on) { return '<div class="tabs"><div' + (on === 0 ? ' class="on"' : '') + '>Today</div><div' + (on === 1 ? ' class="on"' : '') + '>Plants</div><div' + (on === 2 ? ' class="on"' : '') + '>Settings</div></div>'; };
  var BAR = function (t, r) { return '<div class="bar"><b style="font-size:17px">' + t + '</b>' + (r ? '<span class="grn">' + r + '</span>' : '') + '</div>'; };
  var F = function (l, v, on) { return '<div class="fld' + (on ? ' on' : '') + '"><small>' + l + '</small><span>' + v + '</span></div>'; };
  var PL = function (n, s, d, late) { return '<div class="pl"><div class="pic"></div><div><b>' + n + '</b><small>' + s + '</small></div><div class="due' + (late ? ' late' : '') + '">' + d + '</div></div>'; };
  var KB = (function () { var k = ''; for (var i = 0; i < 30; i++) k += '<i></i>'; return '<div class="kb">' + k + '</div>'; })();
  window.MOCKS = {
    /* Adding a plant: how often to water */
    'o-species': function () {
      return SB + BAR('Add a plant', '') + '<div class="bd">' + F('Name', 'Kitchen Monstera') + F('Species', 'Monst', true) +
        '<div class="cd" style="padding:6px 14px"><div class="set">Monstera deliciosa</div><div class="set" style="color:var(--soft)">Monstera adansonii</div></div>' +
        '<div class="cd" style="background:var(--pale);border-color:transparent"><b>Water every 7 days</b><p class="sm" style="margin-top:4px">Suggested for this species. You can change it.</p></div><div class="b p" style="margin-top:auto">Save</div></div>';
    },
    'o-presets': function () {
      return SB + BAR('Add a plant', '') + '<div class="bd">' + F('Name', 'Kitchen Monstera') + F('Species (optional)', 'Monstera') +
        '<h3 style="margin-top:6px">How thirsty is it?</h3><div class="seg"><div>Thirsty</div><div class="on">Average</div><div>Dry</div></div>' +
        '<p class="sm">Average: water every 7 days, when the top of the soil feels dry. Change the number later in the plant\'s page.</p><div class="b p" style="margin-top:auto">Save</div></div>';
    },
    'o-photo': function () {
      return SB + BAR('Add a plant', '') + '<div class="bd">' +
        '<div class="cd" style="height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;border-style:dashed"><div class="pic" style="width:70px;height:70px"></div><b>Take a photo of the plant</b></div>' +
        '<div class="cd"><span class="tag">Looks like</span><h3 style="margin-top:6px">Monstera deliciosa</h3><p class="sm">Water every 7 days. Bright, indirect light.</p></div></div>' +
        '<div class="ft"><div class="b p">Add this plant</div><div class="b s">Not right, type the species</div></div>';
    },
    /* Adding a plant: Save and the keyboard */
    'o-savebar': function () {
      return SB + BAR('Add a plant', '') + '<div class="bd">' + F('Name', 'Kitchen Monstera') + F('Species', 'Monstera') + F('Notes', 'Window, left side', true) + '</div>' +
        '<div style="flex:none;padding:10px 14px;background:var(--surface);border-top:1.5px solid var(--line);position:relative;z-index:6"><div class="b p">Save</div></div>' + KB;
    },
    'o-savetop': function () {
      return SB + BAR('Add a plant', 'Save') + '<div class="bd">' + F('Name', 'Kitchen Monstera') + F('Species', 'Monstera') + F('Notes', 'Window, left side', true) +
        '<p class="hint">Save stays in the top bar while you type.</p></div>' + KB;
    },
    /* Today list: overdue */
    'o-sections': function () {
      return SB + BAR('Today', '') + '<div class="bd"><div class="hd">Late</div>' + PL('Fern', 'Hall', '2 days', 1) + PL('Basil', 'Kitchen', '1 day', 1) +
        '<div class="hd" style="margin-top:6px">Due today</div>' + PL('Monstera', 'Kitchen', 'Today') + '</div>' + TABS(0);
    },
    'o-labels': function () {
      return SB + BAR('Today', '') + '<div class="bd">' + PL('Fern', 'Hall, 2 days late', '2 days', 1) + PL('Basil', 'Kitchen, 1 day late', '1 day', 1) + PL('Monstera', 'Kitchen', 'Today') + '</div>' + TABS(0);
    },
    'o-summary': function () {
      return SB + BAR('Today', '') + '<div class="bd"><div class="cd" style="background:#f6ddd6;border-color:transparent"><b>2 plants are late</b><p class="sm" style="margin-top:2px;color:var(--ink)">Fern and Basil</p><div class="b s" style="margin-top:10px;width:auto">Water both now</div></div>' +
        PL('Monstera', 'Kitchen', 'Today') + PL('Fern', 'Hall', 'Late', 1) + PL('Basil', 'Kitchen', 'Late', 1) + '</div>' + TABS(0);
    },
    /* Reminders: what the notification says */
    'o-names': function () {
      return SB.replace('9:41', '9:00') + '<div class="bd" style="gap:16px;background:linear-gradient(#c9dcc4,#e9f0e4)"><div class="clk">9:00</div><div class="nt"><div class="ap"></div><div><b>Sprig</b><span>Water 3 plants: Monstera, Fern, Basil</span></div><small>now</small></div></div>';
    },
    'o-rooms': function () {
      return SB.replace('9:41', '9:00') + '<div class="bd" style="gap:12px;background:linear-gradient(#c9dcc4,#e9f0e4)"><div class="clk">9:00</div><div class="nt"><div class="ap"></div><div><b>Sprig, Kitchen</b><span>Monstera and Basil are due</span></div><small>now</small></div><div class="nt"><div class="ap"></div><div><b>Sprig, Hall</b><span>Fern is due</span></div><small>now</small></div></div>';
    },
    'o-digest': function () {
      return SB.replace('9:41', '8:00') + '<div class="bd" style="gap:16px;background:linear-gradient(#c9dcc4,#e9f0e4)"><div class="clk">8:00</div><div class="nt"><div class="ap"></div><div><b>Sprig, your week</b><span>Today: Fern, Basil, Monstera. In 3 days: Peace lily. Tap to open the plan.</span></div><small>now</small></div></div>';
    },
    /* Settings: reminder row */
    'o-rows': function () {
      return SB + BAR('Settings', '') + '<div class="bd"><div class="grp"><div class="set">Reminders<div class="sw on"></div></div><div class="set">Remind me at<div class="tm">9:00</div></div></div></div>' + TABS(2);
    },
    'o-reveal': function () {
      return SB + BAR('Settings', '') + '<div class="bd"><div class="grp"><div class="set">Reminders<div class="sw on"></div></div><div class="set">Remind me at<div class="tm">9:00</div></div></div>' +
        '<div class="grp"><div class="set">Reminders<div class="sw"></div></div></div><p class="hint">Top: switch on, time row shown. Bottom: switch off, time row hidden.</p></div>' + TABS(2);
    }
  };
})();
