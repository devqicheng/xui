const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/CEO/Desktop/speedtest/ui/src/sections';
const files = [
  'ButtonSection.jsx', 'InputSection.jsx', 'BadgeSection.jsx',
  'ToggleSection.jsx', 'ProgressSection.jsx', 'SegmentSection.jsx', 'CardSection.jsx'
];

const removes = [
  "import '../components/Button.jsx';",
  "import '../components/Card.jsx';",
  "import '../components/Input.jsx';",
  "import '../components/Badge.jsx';",
  "import '../components/Toggle.jsx';",
  "import '../components/Progress.jsx';",
  "import '../components/Segment.jsx';",
];

for (const f of files) {
  const fp = path.join(dir, f);
  if (!fs.existsSync(fp)) continue;
  let c = fs.readFileSync(fp, 'utf8');
  for (const r of removes) {
    c = c.replace(r + '\n', '');
    c = c.replace(r, '');
  }
  fs.writeFileSync(fp, c);
  console.log('cleaned: ' + f);
}
console.log('all done');
