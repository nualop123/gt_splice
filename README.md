<div align="center">

# 🌱 Growtopia Splice Finder

**เครื่องหาสูตรผสมเมล็ด (splice) ของ Growtopia เลือกเมล็ด 2 ช่องแล้วรู้ผลทันที หรือเลือกผลลัพธ์แล้วดูว่าต้องผสมอะไร**

A fast, offline-friendly splice recipe finder for Growtopia, in Thai and English.

![License: MIT](https://img.shields.io/badge/license-MIT-b8783a)
![Recipes](https://img.shields.io/badge/recipes-902-52b934)
![Items](https://img.shields.io/badge/items-960-3fa9ee)
![Tiers](https://img.shields.io/badge/tiers-2--17-8a5426)
![No build step](https://img.shields.io/badge/build-none%20needed-555)
![Made by Linua](https://img.shields.io/badge/made%20by-Linua-ff8fb1)

<img src="docs/demo.gif" alt="เลือก Purple Block กับ Orange Block แล้วได้ Rainbow Block" width="360">

</div>

---

## สารบัญ

- [ทำอะไรได้บ้าง](#ทำอะไรได้บ้าง)
- [ภาพตัวอย่าง](#ภาพตัวอย่าง)
- [เริ่มใช้งาน](#เริ่มใช้งาน)
- [เปิดเป็นเว็บด้วย GitHub Pages](#เปิดเป็นเว็บด้วย-github-pages)
- [โครงสร้างโปรเจกต์](#โครงสร้างโปรเจกต์)
- [เครื่องมือ (Python)](#เครื่องมือ-python)
- [อัปเดตสูตร](#อัปเดตสูตร)
- [เพิ่มภาษา](#เพิ่มภาษา)
- [เครดิตและสัญญาอนุญาต](#เครดิตและสัญญาอนุญาต)
- [English](#english)

## ทำอะไรได้บ้าง

| | |
|---|---|
| 🧪 **ผสมแบบในเกม** | เลือก **ช่อง 1 + ช่อง 2** แล้วเห็นผลลัพธ์ทันที เลือกช่องแรกแล้ว ช่องที่สองจะโชว์เฉพาะเมล็ดที่ผสมกันได้ พร้อมบอกว่าจะได้อะไร |
| 🎯 **เลือกผลลัพธ์ก่อนก็ได้** | แตะช่องผลลัพธ์ ค้นหาของที่อยากได้ ระบบใส่ส่วนผสมให้เอง กรองตาม Tier ได้ |
| ⇄ **สลับช่อง** | สลับช่อง 1 กับ 2 ได้ ผลลัพธ์ไม่เปลี่ยน |
| 🔽 **ลูกศรดูที่มาที่ไป** | กดลูกศรท้ายแต่ละแถว เห็นว่าไอเทมนั้น **ผสมจากอะไร** และ **ผสมต่อเป็นอะไร** กดชื่อในนั้นเพื่อไล่ต่อได้เรื่อยๆ |
| 🌳 **ผังวิธีทำ** | ไล่สูตรย้อนกลับจนถึงเมล็ดพื้นฐาน กด **ดูสูตร →** เพื่อไล่สูตรของชั้นไหนก็ได้ พร้อมนับเมล็ดพื้นฐานที่ต้องใช้ทั้งหมด |
| 🔁 **ผสมต่อ** | ดูว่าเมล็ดที่เลือกเอาไปทำอะไรต่อได้บ้าง |
| ↶ **ย้อนกลับ** | กลับไปสูตรก่อนหน้าที่เพิ่งดู |
| 🌐 **ไทย / English** | สลับภาษาด้วยปุ่มรูปโลก เว็บจำภาษาที่เลือกไว้ |
| 🌗 **โทนสว่าง / มืด** | ครั้งแรกเปิดตามโหมดของเครื่อง กดปุ่มพระอาทิตย์/พระจันทร์เพื่อเลือกเอง เว็บจำไว้ให้ |
| ✨ **เอฟเฟกต์** | ผสมสำเร็จมีประกายเด้ง ผสมไม่ได้ช่องจะสั่น กลางวันมีเมฆ กลางคืนมีดาว และปิดเอฟเฟกต์เองถ้าเครื่องตั้ง “ลดการเคลื่อนไหว” |
| 📴 **ใช้ออฟไลน์ได้** | ไม่ต้องลงอะไร ไม่ต้องมีเซิร์ฟเวอร์ ดับเบิลคลิกเปิดได้เลย |

## ภาพตัวอย่าง

<p align="center">
  <img src="docs/screenshot-pick.png" alt="หน้าเลือกเมล็ด พร้อมแถวที่กางดูว่าผสมจากอะไร" width="240">
  <img src="docs/screenshot-recipe.png" alt="ผังวิธีทำ Rainbow Block" width="240">
  <img src="docs/screenshot-dark.png" alt="โหมดกลางคืน ภาษาอังกฤษ" width="240">
</p>
<p align="center">
  <img src="docs/screenshot-desktop.png" alt="หน้าจอคอมพิวเตอร์" width="760">
</p>

> รูปเมล็ดในเว็บเป็นภาพที่วาดขึ้นเอง สีและลายสร้างจากชื่อไอเทม ไม่ใช่ภาพจากเกม

## เริ่มใช้งาน

**แบบง่ายสุด:** ดาวน์โหลด repo (ปุ่ม **Code → Download ZIP**) แตกไฟล์ แล้วดับเบิลคลิก `index.html`

**แบบไฟล์เดียว:** ถ้าอยากได้ HTML ไฟล์เดียวไว้ส่งต่อหรือเก็บในมือถือ

```bash
python tools/build_single.py
# ได้ไฟล์ dist/growtopia-splice.html
```

ถ้าไม่มีเน็ต ตัวหนังสือจะใช้ฟอนต์ของเครื่องแทน ส่วนอื่นใช้งานได้ครบ

## เปิดเป็นเว็บด้วย GitHub Pages

1. อัปไฟล์ทั้งหมดขึ้น repo (ไฟล์ `index.html` ต้องอยู่นอกสุด)
2. ไปที่ **Settings → Pages**
3. **Source** เลือก **Deploy from a branch** แล้วเลือก branch `main` และโฟลเดอร์ `/ (root)` กด **Save**
4. รอ 1–2 นาที จะได้ลิงก์รูปแบบ `https://<ชื่อผู้ใช้>.github.io/<ชื่อ-repo>/`

> 🔗 **เดโม:** `https://<ชื่อผู้ใช้>.github.io/<ชื่อ-repo>/` ← เปลี่ยนเป็นลิงก์จริงหลังเปิด Pages

## โครงสร้างโปรเจกต์

```
├── index.html              หน้าเว็บ
├── css/
│   └── style.css           หน้าตาและเอฟเฟกต์ทั้งหมด
├── js/
│   ├── app.js              การทำงานของเว็บ
│   ├── i18n.js             ข้อความไทย/อังกฤษ
│   ├── seeds.js            วาดรูปเมล็ด (ใช้ js/icons.js แทนถ้ามี)
│   └── data.js             ข้อมูลสูตร (สร้างจาก tools/build_data.py)
├── data/
│   ├── wiki_recipes.txt    สูตรจาก Growtopia Wiki แยกตาม Tier
│   ├── legacy_splicables.txt  สูตรจาก GrowtopiaItemDatabase
│   └── recipes.json        สูตรทั้งหมดแบบอ่านง่าย
├── tools/                  เครื่องมือ Python
├── docs/                   ภาพหน้าจอใน README
├── LICENSE
└── README.md
```

ไม่มีขั้นตอน build ไม่มี framework เป็น HTML + CSS + JavaScript ล้วน แก้ไฟล์แล้วรีเฟรชหน้าได้เลย

## เครื่องมือ (Python)

ต้องใช้ Python 3.9 ขึ้นไป เครื่องมือที่เกี่ยวกับรูปต้องลง Pillow ก่อน: `pip install pillow`

| คำสั่ง | ใช้ทำอะไร |
|---|---|
| `python tools/build_data.py` | รวมสูตรจาก `data/` เป็น `js/data.js` และ `data/recipes.json` |
| `python tools/build_single.py` | รวมเว็บทั้งหมดเป็น HTML ไฟล์เดียวใน `dist/` |
| `python tools/rttex.py <โฟลเดอร์> <ปลายทาง>` | แปลงไฟล์ `.rttex` ของเกมเป็น PNG |
| `python tools/items_dat.py <items.dat>` | อ่านรายชื่อไอเทมจาก `items.dat` |
| `python tools/make_icons.py --game ... --items ...` | สร้างรูปไอเทมจากเกมในเครื่องตัวเอง (ดูด้านล่าง) |

### รูปไอเทมจริง (ใช้ส่วนตัวเท่านั้น)

รูปไอเทมเป็นลิขสิทธิ์ของเกม repo นี้จึงไม่มีรูปพวกนั้น ถ้ามีเกมในเครื่อง สร้างไว้ดูเองได้:

```bash
python tools/make_icons.py --game "%LOCALAPPDATA%\Growtopia\game" --items "%LOCALAPPDATA%\Growtopia\cache\items.dat"
```

จะได้ไฟล์ `js/icons.js` แล้วเว็บจะใช้รูปจริงแทนรูปเมล็ดวาดเอง ไฟล์นี้อยู่ใน `.gitignore` แล้ว

> ⚠️ **อย่า commit หรืออัป `js/icons.js` ขึ้นเว็บ** เพราะเป็นภาพของเกม

## อัปเดตสูตร

แก้ไฟล์ `data/wiki_recipes.txt` เขียนสูตรละบรรทัดใต้หัว Tier:

```
#9
Rainbow Block|Purple Block|Orange Block
Ice Sculptures|Ice|Glass Block|ต้องมีหัวใจ Growch ขนาด 6
```

รูปแบบคือ `ผลลัพธ์|เมล็ด A|เมล็ด B` ช่องที่ 4 ใส่หมายเหตุได้ (ไม่ใส่ก็ได้) แล้วรัน

```bash
python tools/build_data.py
```

## เพิ่มภาษา

เปิด `js/i18n.js` คัดลอกบล็อก `en: { ... }` ตั้งชื่อใหม่ เช่น `id:` แก้ `short` (ตัวย่อบนปุ่ม) กับ `switchTo` (คำอธิบายปุ่ม) แล้วแปลข้อความที่เหลือ ปุ่มรูปโลกจะวนไปถึงภาษาใหม่ให้เอง ไม่ต้องแก้ไฟล์อื่น

## เครดิตและสัญญาอนุญาต

- สูตรผสมจาก [Growtopia Wiki](https://growtopiawiki.com/w/Tree) หน้า Guide:Splice (แก้ไขล่าสุด ม.ค.–มี.ค. 2026)
- สูตรที่ไม่มีในวิกิมาจาก [GrowtopiaItemDatabase](https://github.com/iRestartz/GrowtopiaItemDatabase) โดย Nenkai ใช้สัญญาอนุญาต [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) สูตรกลุ่มนี้ติดป้าย “ข้อมูลเก่า” ในเว็บ และอาจเปลี่ยนไปแล้ว
- ฟอนต์ [Mitr](https://fonts.google.com/specimen/Mitr) และ [IBM Plex Sans Thai](https://fonts.google.com/specimen/IBM+Plex+Sans+Thai) จาก Google Fonts

**โค้ด:** สัญญาอนุญาต MIT © 2026 Linua ดู [LICENSE](LICENSE) เอาไปใช้ แก้ หรือแจกต่อได้ แต่ต้องคงชื่อ Linua ไว้ในไฟล์ LICENSE

เว็บนี้เป็นแฟนเมด ไม่เกี่ยวข้องกับ Ubisoft หรือ Growtopia ชื่อเกมและภาพในเกมเป็นของเจ้าของลิขสิทธิ์

---

## English

**Growtopia Splice Finder** lets you pick two seeds to see what they splice into, or pick a result to see its recipe.

**Features**
- Slot 1 + Slot 2 = Result, just like in the game. After you pick one seed, the other slot only lists seeds that splice with it.
- Pick a result first and the ingredients fill in. Filter by tier.
- Arrow on every row shows what an item is **made from** and what it **splices into**. Tap any name to keep following the chain.
- Recipe tree back to base seeds, with **View recipe →** on every step and a total count of base seeds.
- Back button, slot swap, Thai/English toggle, a light/dark switch that remembers your choice, and motion that turns off with “reduce motion”.
- 902 recipes, 960 items, tiers 2–17. Works offline, no build step.

**Run it:** open `index.html`, or run `python tools/build_single.py` for a single HTML file in `dist/`. To host it, turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

**Real item icons:** not included, because they are game art. `tools/make_icons.py` builds `js/icons.js` from your own install for personal use. It is git-ignored; please don't publish it.

**Credits:** recipe data from the Growtopia Wiki and [GrowtopiaItemDatabase](https://github.com/iRestartz/GrowtopiaItemDatabase) by Nenkai (CC-BY-4.0). Code under the MIT License © 2026 Linua. Fan-made, not affiliated with Ubisoft or Growtopia.
