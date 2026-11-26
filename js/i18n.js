/* UI text. To add a language, copy the en block, give it a new key (e.g. id:),
   set short + switchTo, and translate. The globe button cycles through every block. */
window.GS_I18N = {
  th: {
    clear: 'ล้างทั้งหมด', back: 'ย้อนกลับ', swap: 'สลับช่อง 1 กับ 2', short: 'ไทย', switchTo: 'เปลี่ยนเป็นภาษาไทย', toLight: 'เปลี่ยนเป็นโหมดสว่าง', toDark: 'เปลี่ยนเป็นโหมดมืด',
    s1: 'ช่อง 1', s2: 'ช่อง 2', res: 'ผลลัพธ์', slotN: n => 'ช่อง ' + n, empty: 'ว่าง', tap: 'แตะเลือก',
    tPick: 'เลือก', tHow: 'วิธีทำ', tUse: 'ผสมต่อ',
    recipes: n => n + ' สูตร', items: n => n + ' รายการ',
    got: 'ได้', old: 'ข้อมูลเก่า', cant: 'Hmm, สองเมล็ดนี้ผสมกันไม่ได้',
    ways: (a, n) => `${a} ผสมได้ ${n} แบบ`, start: 'แตะช่องเพื่อเลือก หรือแตะผลลัพธ์เพื่อหาสูตร',
    ph1: 'ค้นหาเมล็ดใส่ช่อง 1', ph2: 'ค้นหาเมล็ดใส่ช่อง 2', phR: 'ค้นหาผลลัพธ์หรือส่วนผสม', phU: 'ค้นหาในรายการ', phH: 'ค้นหาสูตร',
    pickR: 'เลือกผลลัพธ์ที่อยากได้', allT: 'ทุก Tier', withX: x => `ผสมกับ ${x} ได้`, allSeeds: 'เมล็ดทั้งหมด',
    pickS: n => `เลือกเมล็ดใส่ช่อง ${n}`, usedIn: n => `ใช้ใน ${n} สูตร`, base: 'พื้นฐาน',
    more: n => `แสดงเพิ่ม (${n})`, none: 'ไม่พบรายการ ลองพิมพ์คำอื่น', search: 'ค้นหาสูตร',
    noRes: 'ยังไม่มีผลลัพธ์ เลือกเมล็ดให้ผสมได้ก่อน หรือพิมพ์ชื่อของที่อยากทำในช่องค้นหา',
    how: n => `วิธีทำ ${n}`, fold: 'แตะลูกศรเพื่อพับ/กาง · กด “ดูสูตร” เพื่อไล่สูตรนั้นต่อ', wiki: 'ดูไอคอนในวิกิ:', need: 'เมล็ดพื้นฐานที่ต้องใช้ทั้งหมด (ต่อ 1 เมล็ด)',
    noSel: 'เลือกเมล็ดก่อน แล้วจะเห็นว่าเอาไปผสมต่อได้อะไรบ้าง', useT: n => `${n} ผสมต่อได้`,
    details: n => `ดูว่า ${n} ผสมจากอะไรและทำอะไรต่อได้`, madeFrom: 'ผสมจาก', into: 'ผสมต่อเป็น',
    baseNote: 'เมล็ดพื้นฐาน ได้จากการทุบบล็อก', noInto: 'ยังไม่มีสูตรที่ใช้ต่อ', seeAll: 'ดูทั้งหมด', load: 'ดูสูตร', baseGo: n => `ดูว่า ${n} ผสมต่อเป็นอะไรได้`,
    notes: { 'ต้องมีหัวใจ Growch ขนาด 6': 'ต้องมีหัวใจ Growch ขนาด 6', 'สุ่ม 1 ใน 10 ชุดซูเปอร์ฮีโร่': 'สุ่ม 1 ใน 10 ชุดซูเปอร์ฮีโร่' },
    foot: 'ข้อมูลสูตรจาก <a href="https://growtopiawiki.com/w/Tree">Growtopia Wiki</a> (แก้ไขล่าสุด ม.ค.–มี.ค. 2026) รวมกับ <a href="https://github.com/iRestartz/GrowtopiaItemDatabase">GrowtopiaItemDatabase</a> (Nenkai, CC-BY-4.0) สำหรับสูตรที่ไม่มีในวิกิ สูตรที่ติดป้าย “ข้อมูลเก่า” อาจเปลี่ยนแล้ว เว็บโดย Linua · เว็บแฟนเมด ไม่เกี่ยวข้องกับ Ubisoft หรือ Growtopia'
  },
  en: {
    clear: 'Clear all', back: 'Back', swap: 'Swap slot 1 and 2', short: 'EN', switchTo: 'Switch to English', toLight: 'Switch to light mode', toDark: 'Switch to dark mode',
    s1: 'Slot 1', s2: 'Slot 2', res: 'Result', slotN: n => 'Slot ' + n, empty: 'empty', tap: 'Tap to pick',
    tPick: 'Pick', tHow: 'Recipe', tUse: 'Used in',
    recipes: n => n + (n === 1 ? ' recipe' : ' recipes'), items: n => n + (n === 1 ? ' item' : ' items'),
    got: 'Makes', old: 'old data', cant: "Hmm, these two seeds can't be spliced",
    ways: (a, n) => `${a} splices ${n} ways`, start: 'Tap a slot to pick, or tap Result to find a recipe',
    ph1: 'Search seeds for slot 1', ph2: 'Search seeds for slot 2', phR: 'Search results or ingredients', phU: 'Search this list', phH: 'Search recipes',
    pickR: 'Pick the result you want', allT: 'All tiers', withX: x => `Works with ${x}`, allSeeds: 'All seeds',
    pickS: n => `Pick a seed for slot ${n}`, usedIn: n => `Used in ${n} recipe${n === 1 ? '' : 's'}`, base: 'base',
    more: n => `Show more (${n})`, none: 'Nothing found, try another word', search: 'Recipe search',
    noRes: 'No result yet. Pick two seeds that splice, or type what you want to make in the search box',
    how: n => `How to make ${n}`, fold: 'Tap an arrow to fold · “View recipe” to follow that item', wiki: 'Icons on the wiki:', need: 'Base seeds needed in total (per seed)',
    noSel: 'Pick a seed first to see what it splices into', useT: n => `${n} splices into`,
    details: n => `Show what ${n} is made from and what it makes`, madeFrom: 'Made from', into: 'Splices into',
    baseNote: 'Base seed, drops from breaking blocks', noInto: 'Not used in any recipe yet', seeAll: 'See all', load: 'View recipe', baseGo: n => `See what ${n} splices into`,
    notes: { 'ต้องมีหัวใจ Growch ขนาด 6': 'Needs a size-6 Growch heart', 'สุ่ม 1 ใน 10 ชุดซูเปอร์ฮีโร่': 'Random 1 of 10 superhero items' },
    foot: 'Recipe data from the <a href="https://growtopiawiki.com/w/Tree">Growtopia Wiki</a> (last edited Jan–Mar 2026), plus <a href="https://github.com/iRestartz/GrowtopiaItemDatabase">GrowtopiaItemDatabase</a> (Nenkai, CC-BY-4.0) for recipes not on the wiki. Recipes marked “old data” may have changed. Made by Linua · Fan-made, not affiliated with Ubisoft or Growtopia'
  }
};
