// Run setupSpaciqCRM once in the existing Apps Script project.
function setupSpaciqCRM() {
  const book = SpreadsheetApp.openById('1q0TR7r4QM02s25xbakVxTfVKmC-4OFxmNPerTzK6fe0');
  const sheet = book.getSheetByName('Enquiries');
  if (!sheet || sheet.getLastRow() < 1) throw new Error('Enquiries needs a header row first.');
  const normalize = value => String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0];
  const find = aliases => headers.findIndex(h => aliases.includes(normalize(h))) + 1;
  const name = find(['name', 'fullname', 'yourname', 'customername']);
  if (!name) throw new Error('Could not find the name column in row 1.');
  const date = find(['date', 'timestamp', 'datetime', 'submittedat', 'submissiondate', 'dateandtime']);
  const phone = find(['phone', 'phonenumber', 'mobile', 'mobilenumber', 'contactnumber']);
  const add = (label, aliases) => {
    const existing = find(aliases);
    if (existing) return existing;
    const col = headers.length + 1;
    if (col > sheet.getMaxColumns()) sheet.insertColumnsAfter(sheet.getMaxColumns(), 1);
    sheet.getRange(1, col).setValue(label);
    headers.push(label);
    return col;
  };
  const status = add('Lead Status', ['leadstatus', 'status', 'stage']);
  const follow = add('Next Follow-up', ['nextfollowup', 'followupdate', 'nextfollowupdate']);
  const priority = add('Priority', ['priority', 'leadpriority']);
  const owner = add('Assigned To', ['assignedto', 'owner', 'assignee']);
  const contacted = add('Last Contacted', ['lastcontacted', 'lastcontactdate']);
  const notes = add('CRM Notes', ['crmnotes', 'notes', 'followupnotes']);
  const stages = ['New', 'Contacted', 'Consultation Scheduled', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];
  const teal = '#123E3D', gold = '#C3A36B', ivory = '#F7F3EB', ink = '#203B39';
  const rows = sheet.getMaxRows() - 1;
  if (rows < 1) throw new Error('Add at least one blank row to Enquiries.');
  const bodyRange = col => sheet.getRange(2, col, rows, 1);
  const listRule = choices => SpreadsheetApp.newDataValidation()
    .requireValueInList(choices, true).setAllowInvalid(false).build();
  bodyRange(status).setDataValidation(listRule(stages));
  bodyRange(priority).setDataValidation(listRule(['High', 'Medium', 'Low']));
  [follow, contacted].forEach(col => bodyRange(col).setNumberFormat('dd mmm yyyy'));
  const dateRule = SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build();
  [follow, contacted].forEach(col => bodyRange(col).setDataValidation(dateRule));
  bodyRange(notes).setWrap(true);
  const last = sheet.getLastRow();
  if (last > 1) {
    const count = last - 1;
    const names = sheet.getRange(2, name, count, 1).getValues();
    const statusRange = sheet.getRange(2, status, count, 1);
    const values = statusRange.getValues(), formulas = statusRange.getFormulas();
    for (let i = 0; i < count; i++) {
      if (formulas[i][0]) values[i][0] = formulas[i][0];
      else if (names[i][0] && !values[i][0]) values[i][0] = 'New';
    }
    statusRange.setValues(values);
  }
  sheet.setFrozenRows(1);
  sheet.setHiddenGridlines(true);
  sheet.setTabColor(teal);
  sheet.getRange(1, 1, 1, headers.length).setBackground(teal)
    .setFontColor('#FFFFFF').setFontWeight('bold').setFontFamily('Arial');
  sheet.setRowHeight(1, 44);
  [[status, 190], [follow, 150], [priority, 110], [owner, 160], [contacted, 150], [notes, 320]]
    .forEach(([col, width]) => sheet.setColumnWidth(col, width));
  const existingFilter = sheet.getFilter();
  if (!existingFilter) sheet.getRange(1, 1, rows + 1, headers.length).createFilter();
  else if (existingFilter.getRange().getNumColumns() < headers.length &&
           existingFilter.getRange().getRow() === 1 && existingFilter.getRange().getColumn() === 1) {
    const criteria = [];
    for (let col = 1; col <= existingFilter.getRange().getNumColumns(); col++) {
      criteria[col] = existingFilter.getColumnFilterCriteria(col);
    }
    existingFilter.remove();
    const expanded = sheet.getRange(1, 1, rows + 1, headers.length).createFilter();
    criteria.forEach((criterion, col) => {
      if (criterion) expanded.setColumnFilterCriteria(col, criterion);
    });
  }
  const letter = n => {
    let s = '';
    while (n > 0) {
      n--;
      s = String.fromCharCode(65 + n % 26) + s;
      n = Math.floor(n / 26);
    }
    return s;
  };
  const st = letter(status), fu = letter(follow);
  const colors = ['#E3EEF9', '#E1F1EB', '#DDEBE8', '#F7EBCF', '#F4E1CC', '#CDE8D4', '#F3DADA'];
  // Keep unrelated conditional formatting and replace rules created by this setup.
  const marker = 'Spaciq CRM';
  const rules = sheet.getConditionalFormatRules().filter(rule => {
    const condition = rule.getBooleanCondition();
    return !condition || !condition.getCriteriaValues().some(v => String(v).includes(marker));
  });
  stages.forEach((stage, i) => {
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(
      '=AND(N("Spaciq CRM")=0,$' + st + '2="' + stage + '")')
      .setBackground(colors[i]).setFontColor(ink).setRanges([bodyRange(status)]).build());
  });
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(
    '=AND(N("Spaciq CRM")=0,ISNUMBER($' + fu + '2),$' + fu + '2<TODAY(),$' + st + '2<>"Won",$' + st + '2<>"Lost")')
    .setBackground('#F3DADA').setFontColor('#842525').setRanges([bodyRange(follow)]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(
    '=AND(N("Spaciq CRM")=0,ISNUMBER($' + fu + '2),$' + fu + '2=TODAY(),$' + st + '2<>"Won",$' + st + '2<>"Lost")')
    .setBackground('#F7EBCF').setRanges([bodyRange(follow)]).build());
  sheet.setConditionalFormatRules(rules);

  if (book.getSheetByName('CRM Dashboard')) {
    book.toast('CRM fields updated. Existing dashboard kept.', 'Spaciq CRM', 8);
    return;
  }
  const dash = book.insertSheet('CRM Dashboard', 0);
  dash.setHiddenGridlines(true);
  dash.setTabColor(gold);
  dash.setColumnWidths(1, 12, 90);
  dash.setColumnWidth(1, 28);
  dash.setColumnWidth(12, 28);
  dash.getRange('A1:L34').setBackground(ivory).setFontFamily('Arial')
    .setFontColor(ink).setVerticalAlignment('middle');
  dash.getRange('B2:K2').merge().setValue('SPACIQ INTERIORS')
    .setBackground(teal).setFontColor('#FFFFFF').setFontFamily('Georgia').setFontSize(23).setFontWeight('bold');
  dash.setRowHeight(2, 56);
  dash.getRange('B3:K3').merge().setValue('Residential design  /  CRM dashboard')
    .setBackground(teal).setFontColor('#E4CCA0');
  dash.getRange('B4:K4').setBackground(gold);
  dash.setRowHeight(4, 5);
  const n = letter(name), f = letter(follow);
  const sr = 'Enquiries!' + st + '2:' + st, fr = 'Enquiries!' + f + '2:' + f;
  const nr = 'Enquiries!' + n + '2:' + n;
  const cards = [
    ['B6:D6', 'B7:D8', 'TOTAL LEADS', '=COUNTA(' + nr + ')'],
    ['E6:G6', 'E7:G8', 'NEW LEADS', '=COUNTIF(' + sr + ',"New")+COUNTIFS(' + nr + ',"<>",' + sr + ',"")'],
    ['H6:K6', 'H7:K8', 'OVERDUE FOLLOW-UPS', '=COUNTIFS(' + fr + ',">0",' + fr + ',"<"&TODAY(),' + sr + ',"<>Won",' + sr + ',"<>Lost")']
  ];
  cards.forEach(([labelRange, valueRange, label, formula]) => {
    dash.getRange(labelRange).merge().setValue(label).setBackground('#E8F0ED').setFontWeight('bold');
    dash.getRange(valueRange).merge().setFormula(formula).setBackground('#E8F0ED')
      .setFontFamily('Georgia').setFontSize(25).setFontColor(teal).setFontWeight('bold');
  });
  dash.getRange('B10:K10').merge().setValue('PIPELINE BY STAGE')
    .setBackground(teal).setFontColor('#FFFFFF').setFontWeight('bold');
  stages.forEach((stage, i) => {
    const row = 11 + i;
    dash.getRange('B' + row + ':F' + row).merge().setValue(stage).setBackground(colors[i]);
    dash.getRange('G' + row + ':H' + row).merge().setFormula(
      '=COUNTIF(' + sr + ',"' + stage + '")' + (stage === 'New' ? '+COUNTIFS(' + nr + ',"<>",' + sr + ',"")' : '')
    ).setFontWeight('bold');
  });
  dash.getRange('B19:K19').merge().setValue('FOLLOW-UP WORKLIST')
    .setBackground(teal).setFontColor('#FFFFFF').setFontWeight('bold');
  dash.getRange('B20:K20').merge().setValue('Open leads with a follow-up date, earliest first.')
    .setFontColor(teal).setFontStyle('italic');
  const workHeaders = ['Name', 'Lead Status', 'Next Follow-up', 'Priority', 'Assigned To'];
  dash.getRange('B22:F22').setValues([workHeaders]).setBackground('#E8F0ED').setFontWeight('bold');
  [190, 170, 145, 100, 150].forEach((width, i) => dash.setColumnWidth(i + 2, width));
  const pr = 'Enquiries!' + letter(priority) + '2:' + letter(priority);
  const ar = 'Enquiries!' + letter(owner) + '2:' + letter(owner);
  dash.getRange('B23').setFormula(
    '=IFERROR(ARRAY_CONSTRAIN(SORT(FILTER({' + [nr, sr, fr, pr, ar].join(',') + '},' +
    'ISNUMBER(' + fr + '),' + sr + '<>"Won",' + sr + '<>"Lost"),3,TRUE),10,5),"No follow-ups scheduled")'
  );
  dash.getRange('D23:D32').setNumberFormat('dd mmm yyyy');
  book.toast('CRM setup complete.', 'Spaciq CRM', 8);
}
