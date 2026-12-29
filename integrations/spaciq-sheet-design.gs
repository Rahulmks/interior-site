// Run styleSpaciqWorkbook once from the Apps Script editor.
// Existing enquiry values are preserved. An existing Overview tab is left untouched.
function styleSpaciqWorkbook() {
  const book = SpreadsheetApp.openById('1q0TR7r4QM02s25xbakVxTfVKmC-4OFxmNPerTzK6fe0');
  const enquiries = book.getSheetByName('Enquiries');
  if (!enquiries) throw new Error('The Enquiries tab was not found.');
  const columns = Math.max(1, enquiries.getLastColumn());
  const headers = enquiries.getRange(1, 1, 1, columns).getDisplayValues()[0]
    .map(value => value.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const findColumn = aliases => headers.findIndex(header => aliases.includes(header)) + 1;
  const dateColumn = findColumn(['date', 'timestamp', 'datetime', 'submittedat', 'submissiondate', 'dateandtime']);
  const nameColumn = findColumn(['name', 'fullname', 'yourname', 'customername']);
  const phoneColumn = findColumn(['phone', 'phonenumber', 'mobile', 'mobilenumber', 'contactnumber']);
  const serviceColumn = findColumn(['service', 'services', 'servicetype', 'typeofservice']);
  const messageColumn = findColumn(['message', 'projectdetails', 'details', 'enquirymessage']);

  const teal = '#123E3D';
  const gold = '#C3A36B';
  const ivory = '#F7F3EB';
  const ink = '#203B39';
  const soft = '#E8F0ED';
  enquiries.setHiddenGridlines(true);
  enquiries.setTabColor(teal);
  enquiries.setFrozenRows(1);
  const rows = enquiries.getMaxRows();
  const table = enquiries.getRange(1, 1, rows, columns);
  const bandings = enquiries.getBandings();
  const banding = bandings.length ? bandings[0] : table.applyRowBanding();
  banding.setHeaderRowColor(teal).setFirstRowColor('#FFFFFF').setSecondRowColor(ivory);
  table.setFontFamily('Arial').setFontSize(10).setFontColor(ink)
    .setVerticalAlignment('middle');
  enquiries.getRange(1, 1, 1, columns).setBackground(teal).setFontColor('#FFFFFF')
    .setFontWeight('bold').setFontSize(11).setHorizontalAlignment('left');
  enquiries.setRowHeight(1, 44);
  for (let col = 1; col <= columns; col++) {
    const width = col === messageColumn ? 360 : col === dateColumn ? 175 :
      col === phoneColumn ? 165 : 190;
    enquiries.setColumnWidth(col, width);
  }
  if (rows > 1) {
    if (dateColumn) enquiries.getRange(2, dateColumn, rows - 1, 1).setNumberFormat('dd mmm yyyy, hh:mm');
    if (phoneColumn) enquiries.getRange(2, phoneColumn, rows - 1, 1).setNumberFormat('@');
    if (messageColumn) enquiries.getRange(2, messageColumn, rows - 1, 1).setWrap(true);
    enquiries.setRowHeights(2, rows - 1, 38);
  }
  if (!enquiries.getFilter()) table.createFilter();

  // Create a separate overview only when the name is available.
  if (book.getSheetByName('Overview')) return;
  if (!dateColumn || !nameColumn) {
    book.toast('Enquiries styled. Overview needs Date/Timestamp and Name/Full Name headers.', 'Spaciq Design', 10);
    return;
  }
  const columnLetter = number => {
    let result = '';
    while (number > 0) {
      number--;
      result = String.fromCharCode(65 + number % 26) + result;
      number = Math.floor(number / 26);
    }
    return result;
  };
  const date = columnLetter(dateColumn);
  const name = columnLetter(nameColumn);
  const service = serviceColumn ? columnLetter(serviceColumn) : '';
  const overview = book.insertSheet('Overview', 0);
  overview.setHiddenGridlines(true);
  overview.setTabColor(gold);
  overview.getRange('A1:L18').setBackground(ivory).setFontFamily('Arial')
    .setFontColor(ink).setVerticalAlignment('middle');
  overview.setColumnWidths(1, 12, 90);
  overview.setColumnWidth(1, 28);
  overview.setColumnWidth(12, 28);
  overview.setRowHeight(1, 20);
  overview.getRange('B2:K2').merge().setValue('SPACIQ INTERIORS')
    .setBackground(teal).setFontColor('#FFFFFF').setFontFamily('Georgia')
    .setFontSize(23).setFontWeight('bold');
  overview.setRowHeight(2, 56);
  overview.getRange('B3:K3').merge().setValue('Residential design  /  Enquiry overview')
    .setBackground(teal).setFontColor('#E4CCA0').setFontSize(11);
  overview.setRowHeight(3, 32);
  overview.getRange('B4:K4').setBackground(gold);
  overview.setRowHeight(4, 4);

  const cards = [
    ['B6:D6', 'B7:D8', 'TOTAL ENQUIRIES', '=COUNTA(Enquiries!' + name + '2:' + name + ')'],
    ['E6:G6', 'E7:G8', 'TODAY', '=COUNTIFS(Enquiries!' + date + '2:' + date + ',">="&TODAY(),Enquiries!' + date + '2:' + date + ',"<"&TODAY()+1)'],
    ['H6:K6', 'H7:K8', 'THIS MONTH', '=COUNTIFS(Enquiries!' + date + '2:' + date + ',">="&EOMONTH(TODAY(),-1)+1,Enquiries!' + date + '2:' + date + ',"<"&EOMONTH(TODAY(),0)+1)']
  ];
  cards.forEach(([labelRange, valueRange, label, formula]) => {
    overview.getRange(labelRange).merge().setValue(label).setBackground(soft)
      .setFontColor(teal).setFontWeight('bold').setFontSize(10);
    overview.getRange(valueRange).merge().setFormula(formula).setBackground(soft)
      .setFontColor(teal).setFontFamily('Georgia').setFontSize(25).setFontWeight('bold');
  });
  overview.getRange('B10:K10').merge().setValue('RECENT ENQUIRIES')
    .setBackground(teal).setFontColor('#FFFFFF').setFontWeight('bold');
  overview.setRowHeight(10, 34);
  overview.getRange('B11:K11').merge().setValue('Latest five submissions  •  Full details are in Enquiries')
    .setFontColor(teal).setFontSize(10);
  overview.getRange('B12:D12').merge().setValue('DATE');
  overview.getRange('E12:G12').merge().setValue('NAME');
  overview.getRange('H12:K12').merge().setValue('SERVICE');
  overview.getRange('B12:K12').setBackground(soft).setFontWeight('bold');
  for (let row = 13; row <= 17; row++) {
    const index = 'LARGE(FILTER(ROW(Enquiries!' + name + '2:' + name + '),Enquiries!' + name + '2:' + name + '<>""),' + (row - 12) + ')';
    const background = row % 2 ? '#FFFFFF' : ivory;
    [[`B${row}:D${row}`, date], [`E${row}:G${row}`, name], [`H${row}:K${row}`, service]]
      .forEach(([range, column]) => {
        const cell = overview.getRange(range).merge().setBackground(background);
        if (column) cell.setFormula('=IFERROR(INDEX(Enquiries!' + column + ':' + column + ',' + index + '),"")');
      });
    overview.getRange(`B${row}:D${row}`).setNumberFormat('dd mmm yyyy');
    overview.setRowHeight(row, 32);
  }
}
