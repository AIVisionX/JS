const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  'frontend/src/pages/OrganizationManagement.jsx',
  'frontend/src/pages/Inventory.jsx',
  'frontend/src/pages/EquipmentManagement.jsx',
  'frontend/src/pages/BoardPage.jsx',
  'frontend/src/pages/ApprovalForm.jsx'
];

for (const file of filesToUpdate) {
  let content = fs.readFileSync(file, 'utf8');
  
  // 1. Add import statement if not exists
  if (!content.includes('ResizableHeader')) {
    content = content.replace(
      /(import React.*?;\r?\n)/,
      "$1import ResizableHeader from '../components/ResizableHeader';\n"
    );
  }

  // 2. Replace <th>Text</th> with <ResizableHeader>Text</ResizableHeader>
  //    And <th className="X">Text</th> with <ResizableHeader>Text</ResizableHeader>
  content = content.replace(/<th(.*?)>(.*?)<\/th>/g, (match, attrs, innerText) => {
    // Determine default width based on text length or common header names
    let defaultWidth = 100;
    if (innerText.includes('이메일') || innerText.includes('제목')) defaultWidth = 250;
    else if (innerText.includes('번호') || innerText.includes('상태') || innerText.includes('수량')) defaultWidth = 80;
    else if (innerText.includes('작성일') || innerText.includes('입사일') || innerText.includes('날짜')) defaultWidth = 120;
    else if (innerText.includes('사번') || innerText.includes('코드')) defaultWidth = 120;
    return `<ResizableHeader defaultWidth={${defaultWidth}}>${innerText}</ResizableHeader>`;
  });

  // 3. Add 'resizable-table' class to tables
  content = content.replace(/<table className="([^"]+)"/g, (match, classNames) => {
    if (!classNames.includes('resizable-table')) {
      return `<table className="${classNames} resizable-table"`;
    }
    return match;
  });

  fs.writeFileSync(file, content);
  console.log('Updated ' + file);
}
