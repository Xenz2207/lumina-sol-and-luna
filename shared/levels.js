/**
 * Handcrafted 20-Stage Bioluminescent Co-op Adventure across 9 biomes.
 * Pure standard ES module shared by server and browser client.
 */

export const ACTS = [
  // =========================================================================
  // STAGE 1 (ACT 0): FIREFLY MEADOW — GUIDED TUTORIAL (Biome: forest)
  // =========================================================================
  {
    id: 0,
    stageNumber: 1,
    isTutorial: true,
    name: 'Firefly Meadow',
    thaiName: 'ลานฝึกหิ่งห้อย',
    subtitle: 'ด่าน 1/20 — เรียนรู้พลังแห่งตะวันและจันทรา',
    biome: 'forest',
    objective: 'ฝึกเดิน กระโดด 2 จังหวะ เผาเถาวัลย์ เสกสะพานแสง และเปิดประตูมิติ',
    stageHints: [
      'กดกระโดด 2 ครั้งติดกันเพื่อทำ Double Jump และกระโดดทะลุขึ้นแท่นลอยชั้นบนได้เลย',
      'SOLA ยิงลำแสงสุริยะเพื่อเผาเถาวัลย์เงาสีม่วงที่ขวางทางเดิน',
      'LUNA ยิงคลื่นจันทราใส่ผลึกสีฟ้าเพื่อเสกสะพานแสงข้ามน้ำตก',
      'จุดทั้งเสาตะวันและผลึกจันทราหน้าประตูโบราณเพื่อเปิดประตูมิติ',
    ],
    width: 2450,
    height: 920,
    spawns: {
      sola: { x: 130, y: 690 },
      luna: { x: 210, y: 690 },
    },
    waterfalls: [
      { id: 't-wf1', x: 1090, y: 90, w: 210, h: 830 },
    ],
    platforms: [
      { id: 't-p0', x: 0, y: 740, w: 560, h: 180, kind: 'moss' },
      { id: 't-p0-step', x: 340, y: 615, w: 160, h: 28, kind: 'moss' },
      { id: 't-p1', x: 640, y: 720, w: 430, h: 200, kind: 'moss' },
      { id: 't-roof1', x: 760, y: 0, w: 165, h: 540, kind: 'stone' },
      { id: 't-p2', x: 1340, y: 720, w: 1110, h: 200, kind: 'moss' },
      { id: 't-p2-mid', x: 1390, y: 625, w: 110, h: 26, kind: 'moss' },
      { id: 't-p2-upper', x: 1510, y: 530, w: 220, h: 28, kind: 'moss' },
      { id: 't-gate-pillar', x: 1985, y: 0, w: 130, h: 510, kind: 'stone' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-t1', x: 1535, y: 720, r: 28 },
    ],
    briars: [
      { id: 'briar-t1', x: 820, y: 540, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-t-moon1', kind: 'lunar', x: 1005, y: 660, linksTo: 'bridge-t1' },
      { id: 'totem-t-sun', kind: 'solar', x: 1790, y: 662, linksTo: 'gate-t1' },
      { id: 'totem-t-moon2', kind: 'lunar', x: 1620, y: 470, linksTo: 'gate-t1' },
    ],
    bridges: [
      { id: 'bridge-t1', x: 1055, y: 720, w: 300, h: 24, requiresTotemId: 'totem-t-moon1' },
    ],
    gates: [
      {
        id: 'gate-t1',
        x: 2025,
        y: 510,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-t-sun', 'totem-t-moon2'],
      },
    ],
    hazards: [
      { id: 'abyss-t0', x: -200, y: 890, w: 2850, h: 110, kind: 'abyss' },
    ],
    shards: [
      { id: 't-s1', x: 290, y: 690 },
      { id: 't-s2', x: 420, y: 565 },
      { id: 't-s3', x: 600, y: 635 },
      { id: 't-s4', x: 1150, y: 670 },
      { id: 't-s5', x: 1260, y: 670 },
      { id: 't-s6', x: 1580, y: 480 },
      { id: 't-s7', x: 1680, y: 480 },
      { id: 't-s8', x: 2165, y: 670 },
    ],
    checkpoints: [
      { id: 't-cp1', x: 1385, y: 720 },
    ],
    enemies: [],
    portal: {
      x: 2300,
      y: 650,
      requiresGateId: 'gate-t1',
    },
    hints: [
      { x: 180, text: 'บทเรียน 1: เดินไปทางขวา แล้วกดกระโดด 2 ครั้ง (Double Jump) เพื่อเก็บผลึกด้านบน' },
      { x: 710, text: 'บทเรียน 2: SOLA กดปุ่มพลังสุริยะ เพื่อเผาเถาวัลย์เงาให้เปิดทาง' },
      { x: 960, text: 'บทเรียน 3: LUNA ยิงคลื่นจันทราใส่ผลึกสีฟ้า เพื่อเสกสะพานแสงข้ามน้ำตก' },
      { x: 1470, text: 'บทเรียน 4: เหยียบเห็ดเด้งขึ้นไปจุดผลึกจันทรา และให้ SOLA จุดเสาตะวันด้านล่าง!' },
    ],
  },

  // =========================================================================
  // STAGE 2 (ACT 1): WHISPERING GLADE (Biome: forest)
  // =========================================================================
  {
    id: 1,
    stageNumber: 2,
    name: 'Whispering Glade',
    thaiName: 'ป่าหิ่งห้อยกระซิบ',
    subtitle: 'ด่าน 2/20 — เถาวัลย์เงาและผีเสื้อแสง',
    biome: 'forest',
    objective: 'ร่วมมือกันผ่านป่าเรืองแสง กำจัดเงามืด และเปิดประตูสู่น้ำตกหมอก',
    stageHints: [
      'กระโดดเหยียบหัวคู่หูเพื่อพุ่งตัวสูง (Partner Boost) เก็บผลึกที่อยู่สูง',
      'ศัตรูที่มีแกนสีทองแพ้พลังตะวัน ส่วนแกนสีฟ้าแพ้พลังจันทรา (โดนพลังน้ำแข็งจะชะงัก)',
      'กดปุ่ม "ผสาน" เมื่ออยู่ใกล้คู่หูเพื่อฟื้นพลังชีวิต +1 หรือชุบชีวิตเพื่อนจากร่างวิญญาณ',
    ],
    width: 3400,
    height: 950,
    spawns: {
      sola: { x: 140, y: 690 },
      luna: { x: 220, y: 690 },
    },
    waterfalls: [
      { id: 'wf-1', x: 1450, y: 90, w: 240, h: 860 },
      { id: 'wf-2', x: 2820, y: 70, w: 175, h: 880 },
    ],
    platforms: [
      { id: 'p0', x: 0, y: 740, w: 680, h: 210, kind: 'moss' },
      { id: 'p1', x: 470, y: 660, w: 150, h: 30, kind: 'moss' },
      { id: 'p2', x: 780, y: 720, w: 620, h: 230, kind: 'moss' },
      { id: 'p_step_up', x: 820, y: 625, w: 120, h: 28, kind: 'moss' },
      { id: 'p_roof1', x: 960, y: 0, w: 185, h: 540, kind: 'stone' },
      { id: 'p3', x: 1740, y: 720, w: 720, h: 230, kind: 'moss' },
      { id: 'p_canopy1', x: 1940, y: 525, w: 270, h: 30, kind: 'moss' },
      { id: 'p4', x: 2570, y: 730, w: 830, h: 220, kind: 'stone' },
      { id: 'p_cliff_mid', x: 2880, y: 635, w: 90, h: 26, kind: 'moss' },
      { id: 'p_cliff_upper', x: 2630, y: 535, w: 240, h: 30, kind: 'moss' },
      { id: 'p_gate_pillar', x: 2940, y: 0, w: 135, h: 520, kind: 'stone' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-1', x: 1965, y: 720, r: 28 },
      { id: 'mush-2', x: 2750, y: 730, r: 28 },
    ],
    briars: [
      { id: 'briar-1', x: 1030, y: 540, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-moon-1', kind: 'lunar', x: 1350, y: 658, linksTo: 'bridge-1' },
      { id: 'totem-sun-1', kind: 'solar', x: 2675, y: 672, linksTo: 'gate-1' },
      { id: 'totem-moon-2', kind: 'lunar', x: 2770, y: 475, linksTo: 'gate-1' },
    ],
    bridges: [
      { id: 'bridge-1', x: 1390, y: 720, w: 360, h: 24, requiresTotemId: 'totem-moon-1' },
    ],
    gates: [
      {
        id: 'gate-1',
        x: 2980,
        y: 520,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-sun-1', 'totem-moon-2'],
      },
    ],
    hazards: [
      { id: 'abyss-0', x: -200, y: 920, w: 3800, h: 100, kind: 'abyss' },
    ],
    shards: [
      { id: 'a0-s1', x: 375, y: 690 },
      { id: 'a0-s2', x: 545, y: 615 },
      { id: 'a0-s3', x: 880, y: 580 },
      { id: 'a0-s4', x: 1515, y: 670 },
      { id: 'a0-s5', x: 1635, y: 670 },
      { id: 'a0-s6', x: 2015, y: 480 },
      { id: 'a0-s7', x: 2145, y: 480 },
      { id: 'a0-s8', x: 2280, y: 670 },
      { id: 'a0-s9', x: 2515, y: 590 },
      { id: 'a0-s10', x: 2690, y: 485 },
      { id: 'a0-s11', x: 2820, y: 485 },
      { id: 'a0-s12', x: 3140, y: 680 },
    ],
    checkpoints: [
      { id: 'a0-cp1', x: 1290, y: 720 },
      { id: 'a0-cp2', x: 2405, y: 720 },
    ],
    enemies: [
      { id: 'a0-e1', x: 1230, y: 670, patrolMinX: 1130, patrolMaxX: 1365, affinity: 'solar', hp: 44 },
      { id: 'a0-e2', x: 2180, y: 670, patrolMinX: 2020, patrolMaxX: 2375, affinity: 'lunar', hp: 44 },
    ],
    portal: {
      x: 3255,
      y: 660,
      requiresGateId: 'gate-1',
    },
    hints: [
      { x: 200, text: 'ลองเหยียบหัวคู่หูเพื่อพุ่งขึ้นที่สูง หรือกดปุ่ม "ผสาน" เมื่ออยู่ใกล้กัน' },
      { x: 930, text: 'SOLA: กดพลังสุริยะเผาเถาวัลย์เงา แล้วยิงใส่ภูตเงาแกนสีทอง' },
      { x: 1300, text: 'LUNA: ยิงคลื่นจันทราที่ผลึกสีฟ้าเพื่อเสกสะพานแสง' },
      { x: 2620, text: 'SOLA จุดเสาตะวันด้านล่าง และ LUNA เหยียบเห็ดขึ้นไปจุดผลึกด้านบน!' },
    ],
  },

  // =========================================================================
  // STAGE 3 (ACT 2): MISTY CASCADE VALLEY (Biome: forest)
  // =========================================================================
  {
    id: 2,
    stageNumber: 3,
    name: 'Misty Cascade Valley',
    thaiName: 'หุบเขาน้ำตกหมอก',
    subtitle: 'ด่าน 3/20 — หุบเขาน้ำตกและเห็ดสปริงเรืองแสง',
    biome: 'forest',
    objective: 'ไต่ระดับผ่านน้ำตก 3 สายด้วยเห็ดเด้งและสะพานจันทราคู่',
    stageHints: [
      'กระโดดหรือเหยียบเห็ดเรืองแสงทะลุขึ้นไปบนแท่นลอยชั้นบนได้เลย!',
      'ด่านนี้มีสะพานแสง 3 ช่วง ให้ LUNA ยิงผลึกสีฟ้าที่อยู่ริมหน้าผาเพื่อเสกทางเดินข้ามน้ำตก',
      'หน้าประตูสุดท้าย มีทั้งแท่นขั้นบันไดและเห็ดเด้งสำหรับขึ้นไปจุดผลึกจันทราชั้นบน',
    ],
    width: 3600,
    height: 980,
    spawns: {
      sola: { x: 120, y: 720 },
      luna: { x: 205, y: 720 },
    },
    waterfalls: [
      { id: 's3-wf1', x: 640, y: 80, w: 190, h: 900 },
      { id: 's3-wf2', x: 1690, y: 70, w: 220, h: 910 },
      { id: 's3-wf3', x: 2770, y: 90, w: 200, h: 890 },
    ],
    platforms: [
      { id: 's3-p0', x: 0, y: 770, w: 540, h: 210, kind: 'moss' },
      { id: 's3-p1', x: 870, y: 730, w: 740, h: 250, kind: 'moss' },
      { id: 's3-p1-mid', x: 895, y: 635, w: 115, h: 26, kind: 'moss' },
      { id: 's3-p1-hi', x: 1020, y: 540, w: 260, h: 28, kind: 'moss' },
      { id: 's3-p2', x: 1940, y: 690, w: 730, h: 290, kind: 'moss' },
      { id: 's3-arch', x: 2210, y: 0, w: 170, h: 510, kind: 'stone' },
      { id: 's3-p3', x: 3000, y: 690, w: 600, h: 290, kind: 'stone' },
      { id: 's3-p3-mid', x: 3005, y: 595, w: 110, h: 26, kind: 'moss' },
      { id: 's3-p3-hi', x: 3040, y: 495, w: 200, h: 28, kind: 'moss' },
      { id: 's3-gate-pillar', x: 3255, y: 0, w: 135, h: 480, kind: 'stone' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s3-1', x: 1055, y: 730, r: 28 },
      { id: 'mush-s3-2', x: 3175, y: 690, r: 28 },
    ],
    briars: [
      { id: 'briar-s3-1', x: 2270, y: 510, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s3-moon1', kind: 'lunar', x: 470, y: 705, linksTo: 'bridge-s3-1' },
      { id: 'totem-s3-moon2', kind: 'lunar', x: 1550, y: 665, linksTo: 'bridge-s3-2' },
      { id: 'totem-s3-sun-bless', kind: 'solar', x: 2490, y: 632, linksTo: 'blessing' },
      { id: 'totem-s3-moon3', kind: 'lunar', x: 2610, y: 625, linksTo: 'bridge-s3-3' },
      { id: 'totem-s3-sun1', kind: 'solar', x: 3095, y: 632, linksTo: 'gate-s3' },
      { id: 'totem-s3-moon4', kind: 'lunar', x: 3130, y: 435, linksTo: 'gate-s3' },
    ],
    bridges: [
      { id: 'bridge-s3-1', x: 530, y: 745, w: 350, h: 24, requiresTotemId: 'totem-s3-moon1' },
      { id: 'bridge-s3-2', x: 1600, y: 705, w: 350, h: 24, requiresTotemId: 'totem-s3-moon2' },
      { id: 'bridge-s3-3', x: 2660, y: 690, w: 350, h: 24, requiresTotemId: 'totem-s3-moon3' },
    ],
    gates: [
      {
        id: 'gate-s3',
        x: 3295,
        y: 480,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s3-sun1', 'totem-s3-moon4'],
      },
    ],
    hazards: [
      { id: 'abyss-s3', x: -200, y: 950, w: 4000, h: 110, kind: 'abyss' },
    ],
    shards: [
      { id: 's3-s1', x: 300, y: 720 },
      { id: 's3-s2', x: 690, y: 695 },
      { id: 's3-s3', x: 1090, y: 490 },
      { id: 's3-s4', x: 1200, y: 490 },
      { id: 's3-s5', x: 1380, y: 680 },
      { id: 's3-s6', x: 1775, y: 655 },
      { id: 's3-s7', x: 2050, y: 640 },
      { id: 's3-s8', x: 2410, y: 640 },
      { id: 's3-s9', x: 2835, y: 640 },
      { id: 's3-s10', x: 3090, y: 445 },
      { id: 's3-s11', x: 3175, y: 445 },
      { id: 's3-s12', x: 3405, y: 640 },
    ],
    checkpoints: [
      { id: 's3-cp1', x: 1995, y: 690 },
    ],
    enemies: [
      { id: 's3-e1', x: 1320, y: 680, patrolMinX: 1150, patrolMaxX: 1520, affinity: 'solar', hp: 48 },
      { id: 's3-e2', x: 2100, y: 640, patrolMinX: 2000, patrolMaxX: 2210, affinity: 'lunar', hp: 48 },
      { id: 's3-e3', x: 2490, y: 640, patrolMinX: 2360, patrolMaxX: 2610, affinity: 'solar', hp: 48 },
    ],
    portal: {
      x: 3485,
      y: 620,
      requiresGateId: 'gate-s3',
    },
    hints: [
      { x: 360, text: 'LUNA: ยิงคลื่นจันทราจุดผลึกหน้าผาเพื่อสร้างสะพานข้ามน้ำตกสายแรก' },
      { x: 960, text: 'เหยียบเห็ดหรือกระโดดผ่านแท่นขั้นบันไดทะลุขึ้นชั้นบนได้เลย!' },
      { x: 2120, text: 'SOLA: เผาเถาวัลย์เงาแล้วจุดเสาตะวันด้านในเพื่อรับพรฟื้นฟูเลือดทั้งคู่!' },
      { x: 3030, text: 'เหยียบเห็ดสปริงหรือไต่แท่นบันไดทะลุขึ้นชั้นบน จุดผลึกสีฟ้าเปิดประตูสู่ยอดไม้แสงเหนือ' },
    ],
  },

  // =========================================================================
  // STAGE 4 (ACT 3): AURORA CANOPY (Biome: canopy)
  // =========================================================================
  {
    id: 3,
    stageNumber: 4,
    name: 'Aurora Canopy',
    thaiName: 'ยอดไม้แสงเหนือ',
    subtitle: 'ด่าน 4/20 — แท่นลอยฟ้าใต้แสงอรุณและออโรรา',
    biome: 'canopy',
    objective: 'ร่วมเดินทางบนแท่นลอยฟ้าเหนือยอดไม้ยักษ์ และสลับพลังเปิดทาง',
    stageHints: [
      'แท่นลอยฟ้าเคลื่อนที่ไปตามจังหวะ รอให้เพื่อนขึ้นพร้อมกันก่อนก้าวข้าม',
      'ยอดไม้มีช่องว่างลมแรง ใช้ Double Jump ปรับจังหวะลงกลางแท่น',
      'เสาสุริยันซ่อนอยู่หลังเถาวัลย์เงาบนกิ่งกลาง ต้องให้ SOLA เคลียร์ทางก่อน',
    ],
    width: 3600,
    height: 980,
    spawns: {
      sola: { x: 130, y: 710 },
      luna: { x: 210, y: 710 },
    },
    waterfalls: [
      { id: 's4-wf1', x: 1350, y: 90, w: 200, h: 890 },
      { id: 's4-wf2', x: 2740, y: 80, w: 195, h: 900 },
    ],
    platforms: [
      { id: 's4-p0', x: 0, y: 760, w: 520, h: 220, kind: 'moss' },
      { id: 's4-p1', x: 910, y: 720, w: 410, h: 260, kind: 'moss' },
      { id: 's4-p2', x: 1640, y: 680, w: 620, h: 300, kind: 'moss' },
      { id: 's4-arch', x: 1890, y: 0, w: 170, h: 500, kind: 'stone' },
      { id: 's4-p2-hi', x: 1670, y: 510, w: 185, h: 28, kind: 'moss' },
      { id: 's4-p3', x: 2630, y: 650, w: 970, h: 330, kind: 'moss' },
      { id: 's4-p3-mid', x: 2770, y: 555, w: 110, h: 26, kind: 'moss' },
      { id: 's4-p3-hi', x: 2940, y: 455, w: 210, h: 28, kind: 'moss' },
      { id: 's4-gate-pillar', x: 3180, y: 0, w: 145, h: 440, kind: 'stone' },
    ],
    movingPlatforms: [
      { id: 'mp-s4-1', x: 640, y: 735, w: 145, h: 26, dx: 115, dy: 0, speed: 1.05, phase: 0 },
      { id: 'mp-s4-2', x: 2375, y: 665, w: 145, h: 26, dx: 105, dy: 0, speed: 1.1, phase: 1.1 },
    ],
    mushrooms: [
      { id: 'mush-s4-1', x: 1715, y: 680, r: 28 },
      { id: 'mush-s4-2', x: 3055, y: 650, r: 28 },
    ],
    briars: [
      { id: 'briar-s4-1', x: 1955, y: 500, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s4-moon1', kind: 'lunar', x: 1270, y: 658, linksTo: 'bridge-s4-1' },
      { id: 'totem-s4-sun1', kind: 'solar', x: 2990, y: 592, linksTo: 'gate-s4' },
      { id: 'totem-s4-moon2', kind: 'lunar', x: 3045, y: 395, linksTo: 'gate-s4' },
    ],
    bridges: [
      { id: 'bridge-s4-1', x: 1310, y: 700, w: 340, h: 24, requiresTotemId: 'totem-s4-moon1' },
    ],
    gates: [
      {
        id: 'gate-s4',
        x: 3225,
        y: 440,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s4-sun1', 'totem-s4-moon2'],
      },
    ],
    hazards: [
      { id: 'abyss-s4', x: -200, y: 950, w: 4000, h: 110, kind: 'abyss' },
    ],
    shards: [
      { id: 's4-s1', x: 310, y: 710 },
      { id: 's4-s2', x: 640, y: 665 },
      { id: 's4-s3', x: 775, y: 665 },
      { id: 's4-s4', x: 1080, y: 670 },
      { id: 's4-s5', x: 1415, y: 650 },
      { id: 's4-s6', x: 1545, y: 650 },
      { id: 's4-s7', x: 1755, y: 460 },
      { id: 's4-s8', x: 2125, y: 630 },
      { id: 's4-s9', x: 2375, y: 595 },
      { id: 's4-s10', x: 2510, y: 595 },
      { id: 's4-s11', x: 2770, y: 600 },
      { id: 's4-s12', x: 2995, y: 405 },
      { id: 's4-s13', x: 3095, y: 405 },
      { id: 's4-s14', x: 3365, y: 600 },
    ],
    checkpoints: [
      { id: 's4-cp1', x: 1685, y: 680 },
      { id: 's4-cp2', x: 2690, y: 650 },
    ],
    enemies: [
      { id: 's4-e1', x: 1110, y: 670, patrolMinX: 960, patrolMaxX: 1260, affinity: 'lunar', hp: 52 },
      { id: 's4-e2', x: 2130, y: 630, patrolMinX: 2040, patrolMaxX: 2220, affinity: 'solar', hp: 52 },
      { id: 's4-e3', x: 2810, y: 600, patrolMinX: 2690, patrolMaxX: 2950, affinity: 'lunar', hp: 52 },
    ],
    portal: {
      x: 3470,
      y: 580,
      requiresGateId: 'gate-s4',
    },
    hints: [
      { x: 450, text: 'ก้าวขึ้นแท่นคริสตัลลอยฟ้าข้ามยอดไม้ไปด้วยกัน' },
      { x: 1850, text: 'SOLA เผาเถาวัลย์เงากลางสะพานกิ่งไม้เพื่อเดินต่อ!' },
      { x: 2920, text: 'ข้างหน้าคือหอคอยลมสุริยะที่บอสรองเฝ้าอยู่ จุดประตูมิติเตรียมพร้อม!' },
    ],
  },

  // =========================================================================
  // STAGE 5 (ACT 4): SOLAR WIND SPIRE — MINI-BOSS ARENA (Biome: canopy)
  // =========================================================================
  {
    id: 4,
    stageNumber: 5,
    name: 'Solar Wind Spire',
    thaiName: 'หอคอยลมสุริยะ',
    subtitle: 'ด่าน 5/20 — พิชิตวิญญาณวายุเงา (มินิบอสกลางทาง)',
    biome: 'canopy',
    objective: 'ปราบมินิบอส "วิญญาณวายุเงา" เพื่อปลดล็อกประตูมิติสู่ถ้ำน้ำตกผลึก',
    stageHints: [
      'สังเกตสีแกนกลางของมินิบอส: สีทองแพ้พลังตะวัน สีฟ้าแพ้พลังจันทรา',
      'เมื่อมินิบอสกางเกราะวายุตอนเลือดเหลือครึ่งเดียว ให้ SOLA จุดเสาซ้าย และ LUNA จุดผลึกขวา!',
      'เห็ดเด้งทั้งสองฝั่งช่วยหลบลูกพลังและกระโดดขึ้นแท่นสูงได้เร็วมาก',
    ],
    width: 1800,
    height: 950,
    spawns: {
      sola: { x: 250, y: 730 },
      luna: { x: 345, y: 730 },
    },
    waterfalls: [
      { id: 's5-wf1', x: 210, y: 70, w: 145, h: 880 },
      { id: 's5-wf2', x: 1445, y: 70, w: 145, h: 880 },
    ],
    platforms: [
      { id: 's5-floor', x: 0, y: 780, w: 1800, h: 170, kind: 'moss' },
      { id: 's5-left-low', x: 180, y: 660, w: 230, h: 28, kind: 'moss' },
      { id: 's5-right-low', x: 1390, y: 660, w: 230, h: 28, kind: 'moss' },
      { id: 's5-left-high', x: 370, y: 490, w: 230, h: 28, kind: 'moss' },
      { id: 's5-right-high', x: 1200, y: 490, w: 230, h: 28, kind: 'moss' },
      { id: 's5-center', x: 750, y: 590, w: 300, h: 28, kind: 'stone' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s5-1', x: 455, y: 780, r: 28 },
      { id: 'mush-s5-2', x: 1345, y: 780, r: 28 },
      { id: 'mush-s5-3', x: 790, y: 780, r: 28 },
    ],
    briars: [],
    totems: [
      { id: 'mb-totem-sun', kind: 'solar', x: 470, y: 432, linksTo: 'boss-shield', bossTotem: true },
      { id: 'mb-totem-moon', kind: 'lunar', x: 1330, y: 432, linksTo: 'boss-shield', bossTotem: true },
    ],
    bridges: [],
    gates: [],
    hazards: [
      { id: 'abyss-s5', x: -200, y: 920, w: 2200, h: 110, kind: 'abyss' },
    ],
    shards: [
      { id: 's5-s1', x: 250, y: 615 },
      { id: 's5-s2', x: 335, y: 615 },
      { id: 's5-s3', x: 455, y: 440 },
      { id: 's5-s4', x: 540, y: 440 },
      { id: 's5-s5', x: 830, y: 535 },
      { id: 's5-s6', x: 970, y: 535 },
      { id: 's5-s7', x: 1260, y: 440 },
      { id: 's5-s8', x: 1345, y: 440 },
      { id: 's5-s9', x: 1465, y: 615 },
      { id: 's5-s10', x: 1550, y: 615 },
    ],
    checkpoints: [
      { id: 's5-cp1', x: 900, y: 780 },
    ],
    enemies: [],
    boss: {
      name: 'Solstice Wraith',
      thaiName: 'วิญญาณวายุเงา — มินิบอสหอคอยลม',
      x: 900,
      y: 325,
      maxHp: 210,
      style: 'wraith',
      isMiniBoss: true,
      shieldThresholds: [0.5],
      sunTotemId: 'mb-totem-sun',
      moonTotemId: 'mb-totem-moon',
    },
    portal: {
      x: 900,
      y: 710,
      requiresBossDefeated: true,
    },
    hints: [
      { x: 260, text: 'เล็งยิงธาตุให้ตรงกับสีแกนกลางของมินิบอส เพื่อทำดาเมจแรงขึ้น!' },
      { x: 820, text: 'เมื่อบอสกางเกราะ ให้ SOLA จุดเสาฝั่งซ้าย และ LUNA จุดผลึกฝั่งขวา!' },
    ],
  },

  // =========================================================================
  // STAGE 6 (ACT 5): CRYSTAL FALLS CAVERN (Biome: cavern)
  // =========================================================================
  {
    id: 5,
    stageNumber: 6,
    name: 'Crystal Falls Cavern',
    thaiName: 'ถ้ำน้ำตกผลึก',
    subtitle: 'ด่าน 6/20 — สะพานแห่งวิญญาณและลิฟต์คริสตัล',
    biome: 'cavern',
    objective: 'ฝ่าถ้ำผลึกเรืองแสง ใช้ลิฟต์คริสตัล และเปิดประตูสู่เขาวงกตสะท้อนแสง',
    stageHints: [
      'แท่นลอยแรกเลื่อนแนวนอน ส่วนแท่นที่สองเลื่อนขึ้น-ลงเป็นลิฟต์สู่ชั้นบน',
      'หลังเผาเถาวัลย์เงา อย่าลืมจุดเสาตะวันด้านหลังเพื่อรับพรฟื้นฟูพลังชีวิต!',
      'ศัตรูในถ้ำมีความไวสูง ให้ LUNA ยิงคลื่นจันทราแช่แข็งให้ชะงักก่อนช่วยกันรุม',
    ],
    width: 3800,
    height: 1050,
    spawns: {
      sola: { x: 130, y: 740 },
      luna: { x: 215, y: 740 },
    },
    waterfalls: [
      { id: 'c-wf1', x: 630, y: 80, w: 220, h: 970 },
      { id: 'c-wf2', x: 1500, y: 60, w: 235, h: 990 },
      { id: 'c-wf3', x: 3060, y: 90, w: 210, h: 960 },
    ],
    platforms: [
      { id: 'c0', x: 0, y: 790, w: 540, h: 260, kind: 'crystal' },
      { id: 'c1', x: 930, y: 740, w: 520, h: 310, kind: 'crystal' },
      { id: 'c1_ledge', x: 1020, y: 620, w: 170, h: 28, kind: 'crystal' },
      { id: 'c2', x: 1780, y: 740, w: 570, h: 310, kind: 'crystal' },
      { id: 'c_arch1', x: 1965, y: 0, w: 180, h: 560, kind: 'stone' },
      { id: 'c3', x: 2580, y: 540, w: 620, h: 510, kind: 'crystal' },
      { id: 'c3_upper', x: 2775, y: 375, w: 230, h: 28, kind: 'crystal' },
      { id: 'c4', x: 3290, y: 620, w: 510, h: 430, kind: 'crystal' },
      { id: 'c4_mid', x: 3320, y: 525, w: 110, h: 26, kind: 'crystal' },
      { id: 'c4_upper', x: 3295, y: 430, w: 180, h: 28, kind: 'crystal' },
      { id: 'c_gate_pillar', x: 3485, y: 0, w: 150, h: 410, kind: 'stone' },
    ],
    movingPlatforms: [
      { id: 'mp-1', x: 660, y: 750, w: 145, h: 26, dx: 115, dy: 0, speed: 1.05, phase: 0 },
      { id: 'mp-2', x: 2395, y: 650, w: 145, h: 26, dx: 0, dy: -115, speed: 1.15, phase: 0.9 },
    ],
    mushrooms: [
      { id: 'mush-3', x: 2825, y: 540, r: 28 },
      { id: 'mush-4', x: 3430, y: 620, r: 28 },
    ],
    briars: [
      { id: 'briar-2', x: 2030, y: 560, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-moon-3', kind: 'lunar', x: 1345, y: 678, linksTo: 'bridge-2' },
      { id: 'totem-sun-2', kind: 'solar', x: 2225, y: 682, linksTo: 'blessing' },
      { id: 'totem-sun-3', kind: 'solar', x: 3365, y: 562, linksTo: 'gate-2' },
      { id: 'totem-moon-4', kind: 'lunar', x: 3385, y: 370, linksTo: 'gate-2' },
    ],
    bridges: [
      { id: 'bridge-2', x: 1440, y: 740, w: 350, h: 24, requiresTotemId: 'totem-moon-3' },
    ],
    gates: [
      {
        id: 'gate-2',
        x: 3530,
        y: 410,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-sun-3', 'totem-moon-4'],
      },
    ],
    hazards: [
      { id: 'abyss-1', x: -200, y: 1015, w: 4200, h: 120, kind: 'abyss' },
    ],
    shards: [
      { id: 'a1-s1', x: 360, y: 740 },
      { id: 'a1-s2', x: 670, y: 675 },
      { id: 'a1-s3', x: 800, y: 675 },
      { id: 'a1-s4', x: 1105, y: 570 },
      { id: 'a1-s5', x: 1550, y: 690 },
      { id: 'a1-s6', x: 1680, y: 690 },
      { id: 'a1-s7', x: 2165, y: 690 },
      { id: 'a1-s8', x: 2465, y: 510 },
      { id: 'a1-s9', x: 2680, y: 490 },
      { id: 'a1-s10', x: 2835, y: 325 },
      { id: 'a1-s11', x: 2945, y: 325 },
      { id: 'a1-s12', x: 3060, y: 490 },
      { id: 'a1-s13', x: 3245, y: 510 },
      { id: 'a1-s14', x: 3340, y: 380 },
      { id: 'a1-s15', x: 3435, y: 380 },
      { id: 'a1-s16', x: 3630, y: 570 },
    ],
    checkpoints: [
      { id: 'a1-cp1', x: 1835, y: 740 },
      { id: 'a1-cp2', x: 2635, y: 540 },
    ],
    enemies: [
      { id: 'a1-e1', x: 1210, y: 690, patrolMinX: 1030, patrolMaxX: 1410, affinity: 'lunar', hp: 50 },
      { id: 'a1-e2', x: 2230, y: 690, patrolMinX: 2120, patrolMaxX: 2325, affinity: 'solar', hp: 50 },
      { id: 'a1-e3', x: 2900, y: 490, patrolMinX: 2740, patrolMaxX: 3150, affinity: 'solar', hp: 56 },
      { id: 'a1-e4', x: 3020, y: 490, patrolMinX: 2810, patrolMaxX: 3165, affinity: 'lunar', hp: 56 },
    ],
    portal: {
      x: 3705,
      y: 550,
      requiresGateId: 'gate-2',
    },
    hints: [
      { x: 520, text: 'กะจังหวะก้าวขึ้นแท่นคริสตัลลอยน้ำไปด้วยกัน' },
      { x: 1900, text: 'SOLA เผาเถาวัลย์ด้านล่างก่อน แล้วขึ้นลิฟต์แสงไปด้วยกัน' },
      { x: 3320, text: 'จุดทั้งเสาตะวันและผลึกจันทราหน้าประตู เพื่อเปิดทางสู่เขาวงกต' },
    ],
  },

  // =========================================================================
  // STAGE 7 (ACT 6): PRISM MIRROR GROTTO (Biome: cavern)
  // =========================================================================
  {
    id: 6,
    stageNumber: 7,
    name: 'Prism Mirror Grotto',
    thaiName: 'เขาวงกตสะท้อนแสง',
    subtitle: 'ด่าน 7/20 — ถ้ำแยกชั้นและการประสานพลังข้ามระดับ',
    biome: 'cavern',
    objective: 'แยกหน้าที่กันระหว่างชั้นบนและชั้นล่าง เพื่อปลดทางผ่านเขาวงกต',
    stageHints: [
      'ช่วงกลางถ้ำมีทางแยกบน-ล่าง: ให้คนหนึ่งขึ้นทางเห็ดเด้ง อีกคนเดินผ่านอุโมงค์เถาวัลย์',
      'ผลึกจันทราแรกอยู่บนชั้นลอย ให้ LUNA กระโดดขึ้นเห็ดไปเปิดสะพานแสงให้คู่หู',
      'อย่าลืมจุดตะเกียงเซฟก่อนขึ้นลิฟต์ผลึกช่วงท้าย',
    ],
    width: 3700,
    height: 1020,
    spawns: {
      sola: { x: 120, y: 740 },
      luna: { x: 200, y: 740 },
    },
    waterfalls: [
      { id: 's7-wf1', x: 860, y: 70, w: 200, h: 950 },
      { id: 's7-wf2', x: 2050, y: 80, w: 210, h: 940 },
      { id: 's7-wf3', x: 2940, y: 70, w: 190, h: 950 },
    ],
    platforms: [
      { id: 's7-p0', x: 0, y: 790, w: 780, h: 230, kind: 'crystal' },
      { id: 's7-p0-hi', x: 560, y: 585, w: 190, h: 28, kind: 'crystal' },
      { id: 's7-p1', x: 1120, y: 760, w: 850, h: 260, kind: 'crystal' },
      { id: 's7-p1-hi', x: 1290, y: 565, w: 380, h: 30, kind: 'crystal' },
      { id: 's7-arch1', x: 1470, y: 0, w: 150, h: 565, kind: 'stone' },
      { id: 's7-p2', x: 2310, y: 740, w: 560, h: 280, kind: 'crystal' },
      { id: 's7-arch2', x: 2510, y: 0, w: 155, h: 560, kind: 'stone' },
      { id: 's7-p3', x: 3170, y: 590, w: 530, h: 430, kind: 'crystal' },
      { id: 's7-p3-mid', x: 3195, y: 500, w: 105, h: 26, kind: 'crystal' },
      { id: 's7-p3-hi', x: 3190, y: 405, w: 185, h: 28, kind: 'crystal' },
      { id: 's7-gate-pillar', x: 3390, y: 0, w: 135, h: 380, kind: 'stone' },
    ],
    movingPlatforms: [
      { id: 'mp-s7-1', x: 2955, y: 660, w: 145, h: 26, dx: 0, dy: -105, speed: 1.15, phase: 0.4 },
    ],
    mushrooms: [
      { id: 'mush-s7-1', x: 615, y: 790, r: 28 },
      { id: 'mush-s7-2', x: 1320, y: 760, r: 28 },
      { id: 'mush-s7-3', x: 3325, y: 590, r: 28 },
    ],
    briars: [
      { id: 'briar-s7-1', x: 1525, y: 595, w: 48, h: 165 },
      { id: 'briar-s7-2', x: 2565, y: 560, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s7-moon1', kind: 'lunar', x: 695, y: 525, linksTo: 'bridge-s7-1' },
      { id: 'totem-s7-moon2', kind: 'lunar', x: 1915, y: 695, linksTo: 'bridge-s7-2' },
      { id: 'totem-s7-sun1', kind: 'solar', x: 3255, y: 532, linksTo: 'gate-s7' },
      { id: 'totem-s7-moon3', kind: 'lunar', x: 3285, y: 345, linksTo: 'gate-s7' },
    ],
    bridges: [
      { id: 'bridge-s7-1', x: 770, y: 775, w: 360, h: 24, requiresTotemId: 'totem-s7-moon1' },
      { id: 'bridge-s7-2', x: 1960, y: 745, w: 360, h: 24, requiresTotemId: 'totem-s7-moon2' },
    ],
    gates: [
      {
        id: 'gate-s7',
        x: 3430,
        y: 380,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s7-sun1', 'totem-s7-moon3'],
      },
    ],
    hazards: [
      { id: 'abyss-s7', x: -200, y: 990, w: 4100, h: 120, kind: 'abyss' },
    ],
    shards: [
      { id: 's7-s1', x: 310, y: 740 },
      { id: 's7-s2', x: 615, y: 535 },
      { id: 's7-s3', x: 920, y: 725 },
      { id: 's7-s4', x: 1030, y: 725 },
      { id: 's7-s5', x: 1350, y: 515 },
      { id: 's7-s6', x: 1450, y: 515 },
      { id: 's7-s7', x: 1710, y: 710 },
      { id: 's7-s8', x: 2080, y: 695 },
      { id: 's7-s9', x: 2210, y: 695 },
      { id: 's7-s10', x: 2425, y: 690 },
      { id: 's7-s11', x: 2745, y: 690 },
      { id: 's7-s12', x: 3025, y: 510 },
      { id: 's7-s13', x: 3250, y: 355 },
      { id: 's7-s14', x: 3540, y: 540 },
    ],
    checkpoints: [
      { id: 's7-cp1', x: 1180, y: 760 },
      { id: 's7-cp2', x: 2350, y: 740 },
    ],
    enemies: [
      { id: 's7-e1', x: 1360, y: 710, patrolMinX: 1270, patrolMaxX: 1480, affinity: 'lunar', hp: 56 },
      { id: 's7-e2', x: 1740, y: 710, patrolMinX: 1615, patrolMaxX: 1920, affinity: 'solar', hp: 56 },
      { id: 's7-e3', x: 2430, y: 690, patrolMinX: 2340, patrolMaxX: 2530, affinity: 'solar', hp: 58 },
      { id: 's7-e4', x: 2750, y: 690, patrolMinX: 2635, patrolMaxX: 2835, affinity: 'lunar', hp: 58 },
    ],
    portal: {
      x: 3610,
      y: 520,
      requiresGateId: 'gate-s7',
    },
    hints: [
      { x: 450, text: 'LUNA: เหยียบเห็ดขึ้นชั้นลอยเพื่อจุดผลึกสีฟ้าเปิดสะพานข้ามน้ำตก!' },
      { x: 1350, text: 'SOLA เผาเถาวัลย์ด้านล่าง ส่วน LUNA เดินด้านบนช่วยกันเก็บผลึกวิญญาณ' },
      { x: 2810, text: 'ขึ้นลิฟต์คริสตัลไปปลดผนึกประตูสู่เขตซากวิหารจันทรา!' },
    ],
  },

  // =========================================================================
  // STAGE 8 (ACT 7): MOONLIT RUIN CHASM (Biome: abyss)
  // =========================================================================
  {
    id: 7,
    stageNumber: 8,
    name: 'Moonlit Ruin Chasm',
    thaiName: 'ซากวิหารจันทรา',
    subtitle: 'ด่าน 8/20 — ซากโบราณสถานท่ามกลางห้วงรัตติกาล',
    biome: 'abyss',
    objective: 'ผสานจังหวะข้ามซากวิหารลอยฟ้า กำจัดผู้เฝ้าเงามืดทั้ง 5 ตน',
    stageHints: [
      'ในห้วงรัตติกาลวิญญาณเงามีพลังมากขึ้น ใช้พลังธาตุที่ตรงกับแกนกลางเพื่อประหยัดเวลา',
      'แท่นหินลอยกลางเหวเชื่อมต่อกันเป็นจังหวะ รอให้เพื่อนกระโดดตามมาพร้อมกัน',
      'เห็ดเด้งหน้าวิหารส่งขึ้นชั้นบนได้โดยตรง',
    ],
    width: 3800,
    height: 1020,
    spawns: {
      sola: { x: 120, y: 730 },
      luna: { x: 210, y: 730 },
    },
    waterfalls: [
      { id: 's8-wf1', x: 750, y: 80, w: 190, h: 940 },
      { id: 's8-wf2', x: 1910, y: 80, w: 205, h: 940 },
      { id: 's8-wf3', x: 3000, y: 80, w: 185, h: 940 },
    ],
    platforms: [
      { id: 's8-p0', x: 0, y: 780, w: 600, h: 240, kind: 'sanctuary' },
      { id: 's8-p1', x: 1020, y: 740, w: 720, h: 280, kind: 'sanctuary' },
      { id: 's8-arch1', x: 1255, y: 0, w: 165, h: 560, kind: 'stone' },
      { id: 's8-p2', x: 2070, y: 720, w: 720, h: 300, kind: 'sanctuary' },
      { id: 's8-p2-hi', x: 2290, y: 525, w: 230, h: 28, kind: 'sanctuary' },
      { id: 's8-p3', x: 3170, y: 660, w: 630, h: 360, kind: 'sanctuary' },
      { id: 's8-p3-mid', x: 3195, y: 565, w: 110, h: 26, kind: 'sanctuary' },
      { id: 's8-p3-hi', x: 3190, y: 465, w: 200, h: 28, kind: 'sanctuary' },
      { id: 's8-gate-pillar', x: 3420, y: 0, w: 145, h: 450, kind: 'stone' },
    ],
    movingPlatforms: [
      { id: 'mp-s8-1', x: 740, y: 755, w: 145, h: 26, dx: 125, dy: 0, speed: 1.15, phase: 0 },
      { id: 'mp-s8-2', x: 2910, y: 690, w: 145, h: 26, dx: 110, dy: 0, speed: 1.18, phase: 1.2 },
    ],
    mushrooms: [
      { id: 'mush-s8-1', x: 2320, y: 720, r: 28 },
      { id: 'mush-s8-2', x: 3355, y: 660, r: 28 },
    ],
    briars: [
      { id: 'briar-s8-1', x: 1315, y: 560, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s8-moon1', kind: 'lunar', x: 1685, y: 675, linksTo: 'bridge-s8-1' },
      { id: 'totem-s8-sun-bless', kind: 'solar', x: 2405, y: 467, linksTo: 'blessing' },
      { id: 'totem-s8-sun1', kind: 'solar', x: 3260, y: 602, linksTo: 'gate-s8' },
      { id: 'totem-s8-moon2', kind: 'lunar', x: 3290, y: 405, linksTo: 'gate-s8' },
    ],
    bridges: [
      { id: 'bridge-s8-1', x: 1730, y: 730, w: 350, h: 24, requiresTotemId: 'totem-s8-moon1' },
    ],
    gates: [
      {
        id: 'gate-s8',
        x: 3465,
        y: 450,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s8-sun1', 'totem-s8-moon2'],
      },
    ],
    hazards: [
      { id: 'abyss-s8', x: -200, y: 990, w: 4200, h: 120, kind: 'abyss' },
    ],
    shards: [
      { id: 's8-s1', x: 360, y: 730 },
      { id: 's8-s2', x: 750, y: 685 },
      { id: 's8-s3', x: 890, y: 685 },
      { id: 's8-s4', x: 1140, y: 690 },
      { id: 's8-s5', x: 1520, y: 690 },
      { id: 's8-s6', x: 1835, y: 680 },
      { id: 's8-s7', x: 1965, y: 680 },
      { id: 's8-s8', x: 2345, y: 475 },
      { id: 's8-s9', x: 2470, y: 475 },
      { id: 's8-s10', x: 2635, y: 670 },
      { id: 's8-s11', x: 2915, y: 620 },
      { id: 's8-s12', x: 3250, y: 415 },
      { id: 's8-s13', x: 3345, y: 415 },
      { id: 's8-s14', x: 3610, y: 610 },
    ],
    checkpoints: [
      { id: 's8-cp1', x: 1075, y: 740 },
      { id: 's8-cp2', x: 2130, y: 720 },
    ],
    enemies: [
      { id: 's8-e1', x: 420, y: 730, patrolMinX: 280, patrolMaxX: 540, affinity: 'solar', hp: 58 },
      { id: 's8-e2', x: 1180, y: 690, patrolMinX: 1060, patrolMaxX: 1280, affinity: 'lunar', hp: 58 },
      { id: 's8-e3', x: 1530, y: 690, patrolMinX: 1410, patrolMaxX: 1680, affinity: 'solar', hp: 60 },
      { id: 's8-e4', x: 2560, y: 670, patrolMinX: 2350, patrolMaxX: 2740, affinity: 'lunar', hp: 62 },
      { id: 's8-e5', x: 3240, y: 610, patrolMinX: 3195, patrolMaxX: 3305, affinity: 'solar', hp: 62 },
    ],
    portal: {
      x: 3680,
      y: 590,
      requiresGateId: 'gate-s8',
    },
    hints: [
      { x: 520, text: 'ข้ามแท่นวิหารลอยฟ้าไปกำจัดภูตเงาและเผาเถาวัลย์ด้านหน้า' },
      { x: 2150, text: 'บนแท่นเห็ดมีเสาตะวันให้ฟื้นฟูเลือดทั้งคู่ก่อนลุยช่วงสุดท้าย!' },
      { x: 3180, text: 'จุดเสาทั้งสองด้านเปิดประตูสู่ทางเดินแห่งสุริยุปราคา' },
    ],
  },

  // =========================================================================
  // STAGE 9 (ACT 8): ECLIPSE CAUSEWAY (Biome: abyss)
  // =========================================================================
  {
    id: 8,
    stageNumber: 9,
    name: 'Eclipse Causeway',
    thaiName: 'ทางเดินแห่งสุริยุปราคา',
    subtitle: 'ด่าน 9/20 — บททดสอบสุดท้ายก่อนเข้าสู่วิหารบอส',
    biome: 'abyss',
    objective: 'ร่วมมือปลดผนึก 3 เสา (ตะวัน 2 + จันทรา 1) เปิดมหาประตูสู่วิหารสุริยุปราคา',
    stageHints: [
      'ประตูสุดท้ายของด่านนี้ใช้เสาทั้งหมด 3 ต้น: เสาตะวัน 2 ต้น (บนซ้าย-ล่างขวา) และผลึกจันทรา 1 ต้น!',
      'ระหว่างทางมีจุดเติมพลังจากเสาตะวันทั้งช่วงกลางและก่อนถึงประตู',
      'ผ่านด่านนี้แล้วจะเป็นศึกตัดสินกับบอสใหญ่ในด่าน 10 เตรียมพลังให้เต็ม!',
    ],
    width: 3900,
    height: 1040,
    spawns: {
      sola: { x: 120, y: 740 },
      luna: { x: 210, y: 740 },
    },
    waterfalls: [
      { id: 's9-wf1', x: 960, y: 80, w: 205, h: 960 },
      { id: 's9-wf2', x: 2210, y: 80, w: 205, h: 960 },
      { id: 's9-wf3', x: 3060, y: 80, w: 190, h: 960 },
    ],
    platforms: [
      { id: 's9-p0', x: 0, y: 790, w: 880, h: 250, kind: 'sanctuary' },
      { id: 's9-arch0', x: 430, y: 0, w: 160, h: 610, kind: 'stone' },
      { id: 's9-p1', x: 1220, y: 750, w: 820, h: 290, kind: 'sanctuary' },
      { id: 's9-p1-hi', x: 1470, y: 560, w: 260, h: 28, kind: 'sanctuary' },
      { id: 's9-p2', x: 2340, y: 580, w: 620, h: 460, kind: 'sanctuary' },
      { id: 's9-arch2', x: 2560, y: 0, w: 160, h: 400, kind: 'stone' },
      { id: 's9-p3', x: 3070, y: 650, w: 830, h: 390, kind: 'sanctuary' },
      { id: 's9-p3-mid', x: 3185, y: 555, w: 115, h: 26, kind: 'sanctuary' },
      { id: 's9-p3-left-hi', x: 3095, y: 455, w: 175, h: 28, kind: 'sanctuary' },
      { id: 's9-p3-right-hi', x: 3325, y: 455, w: 175, h: 28, kind: 'sanctuary' },
      { id: 's9-gate-pillar', x: 3535, y: 0, w: 145, h: 440, kind: 'stone' },
    ],
    movingPlatforms: [
      { id: 'mp-s9-1', x: 2145, y: 665, w: 145, h: 26, dx: 0, dy: -110, speed: 1.2, phase: 0.3 },
    ],
    mushrooms: [
      { id: 'mush-s9-1', x: 1495, y: 750, r: 28 },
      { id: 'mush-s9-2', x: 3350, y: 650, r: 28 },
      { id: 'mush-s9-3', x: 3145, y: 650, r: 28 },
    ],
    briars: [
      { id: 'briar-s9-1', x: 485, y: 610, w: 48, h: 180 },
      { id: 'briar-s9-2', x: 2615, y: 400, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s9-moon1', kind: 'lunar', x: 820, y: 725, linksTo: 'bridge-s9-1' },
      { id: 'totem-s9-bless1', kind: 'solar', x: 1600, y: 502, linksTo: 'blessing' },
      { id: 'totem-s9-sun1', kind: 'solar', x: 3180, y: 397, linksTo: 'gate-s9' },
      { id: 'totem-s9-moon2', kind: 'lunar', x: 3410, y: 395, linksTo: 'gate-s9' },
      { id: 'totem-s9-sun2', kind: 'solar', x: 3455, y: 592, linksTo: 'gate-s9' },
    ],
    bridges: [
      { id: 'bridge-s9-1', x: 870, y: 765, w: 360, h: 24, requiresTotemId: 'totem-s9-moon1' },
    ],
    gates: [
      {
        id: 'gate-s9',
        x: 3580,
        y: 440,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s9-sun1', 'totem-s9-moon2', 'totem-s9-sun2'],
      },
    ],
    hazards: [
      { id: 'abyss-s9', x: -200, y: 1010, w: 4300, h: 120, kind: 'abyss' },
    ],
    shards: [
      { id: 's9-s1', x: 320, y: 740 },
      { id: 's9-s2', x: 675, y: 740 },
      { id: 's9-s3', x: 990, y: 715 },
      { id: 's9-s4', x: 1110, y: 715 },
      { id: 's9-s5', x: 1525, y: 510 },
      { id: 's9-s6', x: 1675, y: 510 },
      { id: 's9-s7', x: 1850, y: 700 },
      { id: 's9-s8', x: 2215, y: 520 },
      { id: 's9-s9', x: 2450, y: 530 },
      { id: 's9-s10', x: 2770, y: 530 },
      { id: 's9-s11', x: 2890, y: 530 },
      { id: 's9-s12', x: 3145, y: 405 },
      { id: 's9-s13', x: 3220, y: 405 },
      { id: 's9-s14', x: 3375, y: 405 },
      { id: 's9-s15', x: 3450, y: 405 },
      { id: 's9-s16', x: 3710, y: 600 },
    ],
    checkpoints: [
      { id: 's9-cp1', x: 1275, y: 750 },
      { id: 's9-cp2', x: 2390, y: 580 },
    ],
    enemies: [
      { id: 's9-e1', x: 685, y: 740, patrolMinX: 575, patrolMaxX: 785, affinity: 'lunar', hp: 62 },
      { id: 's9-e2', x: 1680, y: 700, patrolMinX: 1520, patrolMaxX: 1960, affinity: 'solar', hp: 64 },
      { id: 's9-e3', x: 1880, y: 700, patrolMinX: 1580, patrolMaxX: 1985, affinity: 'lunar', hp: 64 },
      { id: 's9-e4', x: 2455, y: 530, patrolMinX: 2380, patrolMaxX: 2560, affinity: 'solar', hp: 64 },
      { id: 's9-e5', x: 2800, y: 530, patrolMinX: 2705, patrolMaxX: 2920, affinity: 'lunar', hp: 64 },
    ],
    portal: {
      x: 3785,
      y: 580,
      requiresGateId: 'gate-s9',
    },
    hints: [
      { x: 360, text: 'SOLA เผาเถาวัลย์เงา แล้วให้ LUNA จุดผลึกสีฟ้าเปิดสะพานยาว!' },
      { x: 2100, text: 'ขึ้นลิฟต์แสงสู่ทางเดินวิหารบน เตรียมปะทะผู้คุ้มกันชุดสุดท้าย' },
      { x: 3120, text: 'ปลดผนึก 3 เสา (ตะวัน 2 + จันทรา 1) เพื่อเข้าสู่ด่านสุดท้าย ด่าน 10!' },
    ],
  },

  // =========================================================================
  // STAGE 10 (ACT 9): SANCTUARY OF ECLIPSE — FINAL BOSS (Biome: sanctuary)
  // =========================================================================
  {
    id: 9,
    stageNumber: 10,
    name: 'Sanctuary of Eclipse',
    thaiName: 'วิหารสุริยุปราคา',
    subtitle: 'ด่าน 10/20 — บอสใหญ่ครึ่งแรก อัมบรา นอคทิส',
    biome: 'sanctuary',
    objective: 'ร่วมใจปราบบอส "อัมบรา นอคทิส" เพื่อเปิดประตูสู่อาณาจักรอัคคีในด่าน 11!',
    stageHints: [
      'สีแกนกลางของบอสบอกจุดอ่อน: สีทองแพ้ SOLA, สีฟ้าแพ้ LUNA (ยิงตรงธาตุแรงขึ้น 1.45x)',
      'บอสจะกางเกราะสุริยุปราคา 2 ครั้ง (เลือด 66% และ 33%): ให้ SOLA จุดเสาซ้าย และ LUNA จุดผลึกขวาพร้อมกัน!',
      'เมื่อเกราะแตก บอสจะมึนงง 4.5 วินาที รีบระดมยิงพลังทั้งคู่ และกด "ผสาน" เพื่อฟื้นเลือด!',
    ],
    width: 1700,
    height: 950,
    spawns: {
      sola: { x: 240, y: 730 },
      luna: { x: 340, y: 730 },
    },
    waterfalls: [
      { id: 's-wf1', x: 185, y: 80, w: 150, h: 870 },
      { id: 's-wf2', x: 1365, y: 80, w: 150, h: 870 },
    ],
    platforms: [
      { id: 's_floor', x: 0, y: 780, w: 1700, h: 170, kind: 'sanctuary' },
      { id: 's_left_low', x: 160, y: 660, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's_right_low', x: 1300, y: 660, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's_left_high', x: 340, y: 490, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's_right_high', x: 1120, y: 490, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's_center', x: 710, y: 590, w: 280, h: 28, kind: 'sanctuary' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-5', x: 450, y: 780, r: 28 },
      { id: 'mush-6', x: 1250, y: 780, r: 28 },
      { id: 'mush-7', x: 755, y: 780, r: 28 },
    ],
    briars: [],
    totems: [
      { id: 'boss-totem-sun', kind: 'solar', x: 425, y: 432, linksTo: 'boss-shield', bossTotem: true },
      { id: 'boss-totem-moon', kind: 'lunar', x: 1275, y: 432, linksTo: 'boss-shield', bossTotem: true },
    ],
    bridges: [],
    gates: [],
    hazards: [
      { id: 'abyss-2', x: -200, y: 920, w: 2100, h: 120, kind: 'abyss' },
    ],
    shards: [
      { id: 'a2-s1', x: 240, y: 620 },
      { id: 'a2-s2', x: 320, y: 620 },
      { id: 'a2-s3', x: 425, y: 440 },
      { id: 'a2-s4', x: 500, y: 440 },
      { id: 'a2-s5', x: 780, y: 525 },
      { id: 'a2-s6', x: 920, y: 525 },
      { id: 'a2-s7', x: 1200, y: 440 },
      { id: 'a2-s8', x: 1275, y: 440 },
      { id: 'a2-s9', x: 1380, y: 620 },
      { id: 'a2-s10', x: 1460, y: 620 },
    ],
    checkpoints: [
      { id: 'a2-cp1', x: 850, y: 780 },
    ],
    enemies: [],
    boss: {
      name: 'Umbra Noctis',
      thaiName: 'อัมบรา นอคทิส — ผู้พิทักษ์สุริยุปราคา',
      x: 850,
      y: 325,
      maxHp: 340,
      style: 'moth',
      isMiniBoss: false,
      shieldThresholds: [0.66, 0.33],
      sunTotemId: 'boss-totem-sun',
      moonTotemId: 'boss-totem-moon',
    },
    portal: {
      x: 850,
      y: 710,
      requiresBossDefeated: true,
    },
    hints: [
      { x: 260, text: 'สังเกตสีแกนกลางของบอส: สีทองแพ้พลังตะวัน สีฟ้าแพ้พลังจันทรา!' },
      { x: 700, text: 'เมื่อบอสกางเกราะสุริยุปราคา ให้จุดทั้งเสาตะวัน (ซ้าย) และผลึกจันทรา (ขวา) พร้อมกัน!' },
    ],
  },

  // =========================================================================
  // STAGE 11 (ACT 10): CINDER CALDERA (Biome: volcano)
  // New Mechanics: Lava Hazards, Spikes, Wind Updrafts
  // =========================================================================
  {
    id: 10,
    stageNumber: 11,
    name: 'Cinder Caldera',
    thaiName: 'ปล่องอัคคีสุริยะ',
    subtitle: 'ด่าน 11/20 — ลมร้อนพัดขึ้นและทะเลลาวาเดือด',
    biome: 'volcano',
    objective: 'อาศัยกระแสลมร้อนลอยตัวข้ามทะเลลาวา เผาเถาวัลย์ และเปิดประตูสู่โรงหลอมเพลิง',
    stageHints: [
      'กระแสลมร้อนสีทอง-มรกตจะพัดตัวคุณลอยขึ้นสูงและรีเซ็ต Double Jump กลางอากาศ!',
      'ระวังบ่อลาวาด้านล่างและหนามอัคคีบนแท่นหิน หากโดนหนามจะเสียเลือด 1 ดวง',
      'หน้าประตูท้ายด่านมีทั้งเห็ดเด้งและกระแสลมช่วยให้ LUNA ขึ้นไปจุดผลึกชั้นบนได้ง่าย',
    ],
    width: 3700,
    height: 1000,
    spawns: {
      sola: { x: 120, y: 730 },
      luna: { x: 210, y: 730 },
    },
    waterfalls: [],
    platforms: [
      { id: 's11-p0', x: 0, y: 780, w: 560, h: 220, kind: 'stone' },
      { id: 's11-p1', x: 860, y: 690, w: 640, h: 310, kind: 'stone' },
      { id: 's11-p1-hi', x: 960, y: 500, w: 220, h: 28, kind: 'stone' },
      { id: 's11-p2', x: 1840, y: 720, w: 740, h: 280, kind: 'stone' },
      { id: 's11-arch', x: 2070, y: 0, w: 165, h: 540, kind: 'stone' },
      { id: 's11-p3', x: 2920, y: 640, w: 780, h: 360, kind: 'stone' },
      { id: 's11-p3-mid', x: 2970, y: 540, w: 115, h: 26, kind: 'stone' },
      { id: 's11-p3-hi', x: 3060, y: 445, w: 210, h: 28, kind: 'stone' },
      { id: 's11-gate-pillar', x: 3340, y: 0, w: 140, h: 430, kind: 'stone' },
    ],
    movingPlatforms: [],
    windZones: [
      { id: 'w-s11-1', x: 610, y: 420, w: 190, h: 520, forceY: -1950, forceX: 90 },
      { id: 'w-s11-2', x: 2640, y: 380, w: 210, h: 560, forceY: -2050, forceX: 100 },
    ],
    mushrooms: [
      { id: 'mush-s11-1', x: 1030, y: 690, r: 28 },
      { id: 'mush-s11-2', x: 3165, y: 640, r: 28 },
    ],
    briars: [
      { id: 'briar-s11-1', x: 2130, y: 540, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s11-moon1', kind: 'lunar', x: 1440, y: 628, linksTo: 'bridge-s11-1' },
      { id: 'totem-s11-sun-bless', kind: 'solar', x: 1070, y: 442, linksTo: 'blessing' },
      { id: 'totem-s11-sun1', kind: 'solar', x: 3250, y: 582, linksTo: 'gate-s11' },
      { id: 'totem-s11-moon2', kind: 'lunar', x: 3165, y: 385, linksTo: 'gate-s11' },
    ],
    bridges: [
      { id: 'bridge-s11-1', x: 1490, y: 705, w: 360, h: 24, requiresTotemId: 'totem-s11-moon1' },
    ],
    gates: [
      {
        id: 'gate-s11',
        x: 3385,
        y: 430,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s11-sun1', 'totem-s11-moon2'],
      },
    ],
    hazards: [
      { id: 'lava-s11', x: -200, y: 920, w: 4100, h: 120, kind: 'lava' },
      { id: 'spike-s11-1', x: 1210, y: 672, w: 72, h: 18, kind: 'spikes' },
      { id: 'spike-s11-2', x: 2350, y: 702, w: 72, h: 18, kind: 'spikes' },
    ],
    shards: [
      { id: 's11-s1', x: 360, y: 730 },
      { id: 's11-s2', x: 705, y: 560 },
      { id: 's11-s3', x: 1020, y: 450 },
      { id: 's11-s4', x: 1120, y: 450 },
      { id: 's11-s5', x: 1620, y: 655 },
      { id: 's11-s6', x: 1740, y: 655 },
      { id: 's11-s7', x: 1960, y: 670 },
      { id: 's11-s8', x: 2480, y: 670 },
      { id: 's11-s9', x: 2745, y: 500 },
      { id: 's11-s10', x: 3115, y: 395 },
      { id: 's11-s11', x: 3215, y: 395 },
      { id: 's11-s12', x: 3530, y: 590 },
    ],
    checkpoints: [
      { id: 's11-cp1', x: 910, y: 690 },
      { id: 's11-cp2', x: 1900, y: 720 },
    ],
    enemies: [
      { id: 's11-e1', x: 1340, y: 640, patrolMinX: 1295, patrolMaxX: 1410, affinity: 'lunar', hp: 62 },
      { id: 's11-e2', x: 2470, y: 670, patrolMinX: 2435, patrolMaxX: 2555, affinity: 'solar', hp: 64, kind: 'chaser', flyAmp: 18 },
    ],
    portal: {
      x: 3600,
      y: 570,
      requiresGateId: 'gate-s11',
    },
    hints: [
      { x: 460, text: 'กระโดดเข้าสู่กระแสลมร้อนเพื่อลอยตัวข้ามทะเลลาวา!' },
      { x: 1980, text: 'SOLA เผาเถาวัลย์และกระโดดข้ามหนามลาวาด้านหน้า' },
      { x: 2950, text: 'เหยียบเห็ดขึ้นชั้นบนจุดผลึกจันทรา เปิดประตูสู่โรงหลอมเพลิง!' },
    ],
  },

  // =========================================================================
  // STAGE 12 (ACT 11): MAGMA FORGE STEPS (Biome: volcano)
  // New Mechanics: Phase Platforms (Sun/Moon), Timed Pulse Laser, Shooter Enemies
  // =========================================================================
  {
    id: 11,
    stageNumber: 12,
    name: 'Magma Forge Steps',
    thaiName: 'โรงหลอมเพลิงบรรพกาล',
    subtitle: 'ด่าน 12/20 — แท่นสลับจังหวะสุริยัน-จันทราและลำแสงเพลิง',
    biome: 'volcano',
    objective: 'จับจังหวะกระโดดข้ามแท่นสลับเฟสทอง-ฟ้า หลบลำแสงเลเซอร์ และปลดประตูมิติ',
    stageHints: [
      'แท่นสีทอง (ตะวัน) และสีฟ้า (จันทรา) จะสลับกันปรากฏและจางหายเป็นจังหวะ ดูการกะพริบก่อนกระโดด!',
      'ลำแสงเลเซอร์สีแดงจะยิงเป็นจังหวะ รอให้ลำแสงดับแล้วค่อยวิ่งผ่าน',
      'ภูตป้อมปืน (Shooter) จะยิงลูกพลังเป็นช่วงๆ ให้ LUNA แช่แข็งหรือรีบยิงธาตุแพ้ทางใส่!',
    ],
    width: 3800,
    height: 1020,
    spawns: {
      sola: { x: 120, y: 730 },
      luna: { x: 210, y: 730 },
    },
    waterfalls: [],
    platforms: [
      { id: 's12-p0', x: 0, y: 780, w: 500, h: 240, kind: 'stone' },
      { id: 's12-p1', x: 1160, y: 730, w: 640, h: 290, kind: 'stone' },
      { id: 's12-p1-hi', x: 1320, y: 540, w: 220, h: 28, kind: 'stone' },
      { id: 's12-p2', x: 2140, y: 700, w: 680, h: 320, kind: 'stone' },
      { id: 's12-arch', x: 2360, y: 0, w: 160, h: 520, kind: 'stone' },
      { id: 's12-p3', x: 3120, y: 640, w: 680, h: 380, kind: 'stone' },
      { id: 's12-p3-hi', x: 3190, y: 450, w: 220, h: 28, kind: 'stone' },
      { id: 's12-gate-pillar', x: 3450, y: 0, w: 140, h: 430, kind: 'stone' },
    ],
    phasePlatforms: [
      { id: 'pp-s12-1', x: 560, y: 750, w: 155, h: 26, phase: 'solar', period: 4.8 },
      { id: 'pp-s12-2', x: 760, y: 735, w: 155, h: 26, phase: 'lunar', period: 4.8 },
      { id: 'pp-s12-3', x: 960, y: 730, w: 155, h: 26, phase: 'solar', period: 4.8 },
      { id: 'pp-s12-4', x: 2875, y: 670, w: 185, h: 26, phase: 'lunar', period: 4.8 },
    ],
    movingPlatforms: [],
    windZones: [
      { id: 'w-s12-1', x: 1875, y: 430, w: 190, h: 500, forceY: -1950, forceX: 60 },
    ],
    mushrooms: [
      { id: 'mush-s12-1', x: 1390, y: 730, r: 28 },
      { id: 'mush-s12-2', x: 3290, y: 640, r: 28 },
    ],
    briars: [
      { id: 'briar-s12-1', x: 2415, y: 520, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s12-moon1', kind: 'lunar', x: 1740, y: 668, linksTo: 'bridge-s12-1' },
      { id: 'totem-s12-sun-bless', kind: 'solar', x: 1430, y: 482, linksTo: 'blessing' },
      { id: 'totem-s12-sun1', kind: 'solar', x: 3370, y: 582, linksTo: 'gate-s12' },
      { id: 'totem-s12-moon2', kind: 'lunar', x: 3300, y: 390, linksTo: 'gate-s12' },
    ],
    bridges: [
      { id: 'bridge-s12-1', x: 1790, y: 715, w: 360, h: 24, requiresTotemId: 'totem-s12-moon1' },
    ],
    gates: [
      {
        id: 'gate-s12',
        x: 3495,
        y: 430,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s12-sun1', 'totem-s12-moon2'],
      },
    ],
    hazards: [
      { id: 'lava-s12', x: -200, y: 940, w: 4200, h: 120, kind: 'lava' },
      { id: 'beam-s12-1', x: 1580, y: 520, w: 22, h: 210, kind: 'pulseBeam', period: 3.8, offset: 0, activeRatio: 0.42 },
      { id: 'beam-s12-2', x: 2630, y: 490, w: 22, h: 210, kind: 'pulseBeam', period: 3.8, offset: 1.6, activeRatio: 0.42 },
    ],
    shards: [
      { id: 's12-s1', x: 310, y: 730 },
      { id: 's12-s2', x: 635, y: 695 },
      { id: 's12-s3', x: 835, y: 680 },
      { id: 's12-s4', x: 1035, y: 675 },
      { id: 's12-s5', x: 1380, y: 490 },
      { id: 's12-s6', x: 1480, y: 490 },
      { id: 's12-s7', x: 1965, y: 600 },
      { id: 's12-s8', x: 2255, y: 650 },
      { id: 's12-s9', x: 2730, y: 650 },
      { id: 's12-s10', x: 2965, y: 615 },
      { id: 's12-s11', x: 3250, y: 400 },
      { id: 's12-s12', x: 3350, y: 400 },
      { id: 's12-s13', x: 3630, y: 590 },
    ],
    checkpoints: [
      { id: 's12-cp1', x: 1215, y: 730 },
      { id: 's12-cp2', x: 2200, y: 700 },
    ],
    enemies: [
      { id: 's12-e1', x: 1670, y: 680, patrolMinX: 1625, patrolMaxX: 1740, affinity: 'solar', hp: 64, kind: 'shooter', shootInterval: 2.8 },
      { id: 's12-e2', x: 2735, y: 650, patrolMinX: 2675, patrolMaxX: 2795, affinity: 'lunar', hp: 66, kind: 'shooter', shootInterval: 2.6 },
    ],
    portal: {
      x: 3705,
      y: 570,
      requiresGateId: 'gate-s12',
    },
    hints: [
      { x: 430, text: 'แท่นสีทอง-สีฟ้าจะสลับกันติด-ดับเป็นจังหวะ รอดูสัญญาณกะพริบแล้วก้าวข้าม!' },
      { x: 1490, text: 'รอให้ลำแสงเลเซอร์สีแดงดับก่อนค่อยวิ่งผ่าน ระวังภูตยิงลูกพลังด้วย!' },
      { x: 3140, text: 'เหยียบเห็ดขึ้นไปจุดผลึกสีฟ้าด้านบน และให้ SOLA จุดเสาด้านล่าง' },
    ],
  },

  // =========================================================================
  // STAGE 13 (ACT 12): FROSTMIRROR RIDGE (Biome: glacier)
  // New Mechanics: Slippery Ice Platforms + High-Altitude Winds
  // =========================================================================
  {
    id: 12,
    stageNumber: 13,
    name: 'Frostmirror Ridge',
    thaiName: 'สันเขากระจกน้ำแข็ง',
    subtitle: 'ด่าน 13/20 — ลานน้ำแข็งลื่นและสายลมเหมันต์',
    biome: 'glacier',
    objective: 'ทรงตัวบนลานน้ำแข็งลื่น ผสานสะพานแสงกับแท่นลอย เพื่อมุ่งสู่ถ้ำวาร์ปผลึก',
    stageHints: [
      'พื้นน้ำแข็งสีฟ้าใสจะลื่นไถลเวลาเบรก ควรกดถอยเล็กน้อยเพื่อหยุดก่อนถึงขอบเหว!',
      'กระโดดบนน้ำแข็งยังคงใช้ Double Jump และเห็ดเด้งได้ตามปกติ',
      'ศัตรูน้ำแข็งเคลื่อนที่เร็ว ให้ SOLA ยิงเปลวตะวันใส่แกนสีทองเพื่อกำจัดให้ไว',
    ],
    width: 3800,
    height: 1020,
    spawns: {
      sola: { x: 120, y: 730 },
      luna: { x: 210, y: 730 },
    },
    waterfalls: [
      { id: 's13-wf1', x: 650, y: 70, w: 185, h: 950 },
      { id: 's13-wf2', x: 2560, y: 70, w: 195, h: 950 },
    ],
    platforms: [
      { id: 's13-p0', x: 0, y: 780, w: 580, h: 240, kind: 'ice' },
      { id: 's13-p1', x: 960, y: 730, w: 720, h: 290, kind: 'ice' },
      { id: 's13-p1-hi', x: 1120, y: 535, w: 230, h: 28, kind: 'ice' },
      { id: 's13-p2', x: 2010, y: 680, w: 520, h: 340, kind: 'ice' },
      { id: 's13-arch', x: 2160, y: 0, w: 155, h: 500, kind: 'stone' },
      { id: 's13-p3', x: 2900, y: 630, w: 900, h: 390, kind: 'ice' },
      { id: 's13-p3-mid', x: 3030, y: 535, w: 120, h: 26, kind: 'ice' },
      { id: 's13-p3-hi', x: 3160, y: 440, w: 220, h: 28, kind: 'ice' },
      { id: 's13-gate-pillar', x: 3455, y: 0, w: 140, h: 420, kind: 'stone' },
    ],
    movingPlatforms: [
      { id: 'mp-s13-1', x: 730, y: 755, w: 150, h: 26, dx: 105, dy: 0, speed: 1.05, phase: 0 },
      { id: 'mp-s13-2', x: 2655, y: 655, w: 150, h: 26, dx: 110, dy: 0, speed: 1.15, phase: 1.2 },
    ],
    phasePlatforms: [
      { id: 'pp-s13-1', x: 1750, y: 705, w: 185, h: 26, phase: 'lunar', period: 4.5 },
    ],
    windZones: [
      { id: 'w-s13-1', x: 1765, y: 430, w: 160, h: 460, forceY: -1850, forceX: 40 },
    ],
    mushrooms: [
      { id: 'mush-s13-1', x: 1185, y: 730, r: 28 },
      { id: 'mush-s13-2', x: 3260, y: 630, r: 28 },
    ],
    briars: [
      { id: 'briar-s13-1', x: 2215, y: 500, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s13-moon1', kind: 'lunar', x: 1620, y: 668, linksTo: 'bridge-s13-1' },
      { id: 'totem-s13-sun-bless', kind: 'solar', x: 1235, y: 477, linksTo: 'blessing' },
      { id: 'totem-s13-sun1', kind: 'solar', x: 3365, y: 572, linksTo: 'gate-s13' },
      { id: 'totem-s13-moon2', kind: 'lunar', x: 3270, y: 380, linksTo: 'gate-s13' },
    ],
    bridges: [
      { id: 'bridge-s13-1', x: 1670, y: 705, w: 350, h: 24, requiresTotemId: 'totem-s13-moon1' },
    ],
    gates: [
      {
        id: 'gate-s13',
        x: 3500,
        y: 420,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s13-sun1', 'totem-s13-moon2'],
      },
    ],
    hazards: [
      { id: 'abyss-s13', x: -200, y: 980, w: 4200, h: 120, kind: 'abyss' },
      { id: 'spike-s13-1', x: 1410, y: 712, w: 72, h: 18, kind: 'spikes' },
      { id: 'spike-s13-2', x: 2970, y: 612, w: 64, h: 18, kind: 'spikes' },
    ],
    shards: [
      { id: 's13-s1', x: 340, y: 730 },
      { id: 's13-s2', x: 750, y: 685 },
      { id: 's13-s3', x: 1185, y: 485 },
      { id: 's13-s4', x: 1295, y: 485 },
      { id: 's13-s5', x: 1840, y: 620 },
      { id: 's13-s6', x: 2100, y: 630 },
      { id: 's13-s7', x: 2410, y: 630 },
      { id: 's13-s8', x: 2680, y: 585 },
      { id: 's13-s9', x: 3080, y: 485 },
      { id: 's13-s10', x: 3220, y: 390 },
      { id: 's13-s11', x: 3325, y: 390 },
      { id: 's13-s12', x: 3630, y: 580 },
    ],
    checkpoints: [
      { id: 's13-cp1', x: 1020, y: 730 },
      { id: 's13-cp2', x: 2060, y: 680 },
    ],
    enemies: [
      { id: 's13-e1', x: 1520, y: 680, patrolMinX: 1495, patrolMaxX: 1610, affinity: 'solar', hp: 66, kind: 'chaser', flyAmp: 14 },
      { id: 's13-e2', x: 2410, y: 630, patrolMinX: 2330, patrolMaxX: 2495, affinity: 'lunar', hp: 68 },
      { id: 's13-e3', x: 3110, y: 580, patrolMinX: 3055, patrolMaxX: 3195, affinity: 'solar', hp: 68, kind: 'shooter', shootInterval: 2.7 },
    ],
    portal: {
      x: 3710,
      y: 560,
      requiresGateId: 'gate-s13',
    },
    hints: [
      { x: 280, text: 'พื้นน้ำแข็งลื่นกว่าปกติ! ระวังไถลตกขอบเหวและคุมจังหวะตอนลงจอด' },
      { x: 1580, text: 'LUNA จุดผลึกสีฟ้าเปิดสะพานแสง หรือใช้ลมเย็นลอยตัวข้ามไปก็ได้!' },
      { x: 3060, text: 'เหยียบเห็ดขึ้นชั้นบนจุดผลึกจันทรา เปิดทางสู่ถ้ำวาร์ปผลึก' },
    ],
  },

  // =========================================================================
  // STAGE 14 (ACT 13): CRYSTAL WARP CAVERN (Biome: glacier)
  // New Mechanics: Paired Teleporter Portals!
  // =========================================================================
  {
    id: 13,
    stageNumber: 14,
    name: 'Crystal Warp Cavern',
    thaiName: 'ถ้ำวาร์ปผลึกเหมันต์',
    subtitle: 'ด่าน 14/20 — วงแหวนวาร์ปทะลุมิติและปริศนาข้ามฟาก',
    biome: 'glacier',
    objective: 'ใช้วงแหวนวาร์ปสีรุ้งทะลุมิติขึ้นชั้นลับ จุดผลึกปลดสะพานและเปิดมหาประตู',
    stageHints: [
      'เดินเข้าไปในวงแหวนวาร์ปเรืองแสงเพื่อเคลื่อนย้ายข้ามไปยังวงแหวนคู่สีเดียวกันทันที!',
      'ห้องชั้นบนมีผลึกจันทราที่เปิดสะพานให้คู่หูเดินต่อด้านล่าง ต้องช่วยกันสลับทาง',
      'หน้าประตูท้ายด่านสามารถวาร์ปขึ้นหอคอยสูงได้โดยตรง หรือใช้เห็ดเด้งขึ้นไปก็ได้!',
    ],
    width: 3750,
    height: 1020,
    spawns: {
      sola: { x: 120, y: 740 },
      luna: { x: 210, y: 740 },
    },
    waterfalls: [
      { id: 's14-wf1', x: 960, y: 70, w: 210, h: 950 },
      { id: 's14-wf2', x: 2210, y: 70, w: 205, h: 950 },
    ],
    platforms: [
      { id: 's14-p0', x: 0, y: 790, w: 860, h: 230, kind: 'ice' },
      { id: 's14-vault1', x: 340, y: 450, w: 460, h: 28, kind: 'crystal' },
      { id: 's14-p1', x: 1220, y: 750, w: 920, h: 270, kind: 'ice' },
      { id: 's14-arch1', x: 1520, y: 0, w: 165, h: 570, kind: 'stone' },
      { id: 's14-p1-hi', x: 1750, y: 560, w: 260, h: 28, kind: 'crystal' },
      { id: 's14-p2', x: 2470, y: 690, w: 1280, h: 330, kind: 'ice' },
      { id: 's14-p2-hi-left', x: 2840, y: 495, w: 210, h: 28, kind: 'crystal' },
      { id: 's14-p2-hi-right', x: 3110, y: 465, w: 220, h: 28, kind: 'crystal' },
      { id: 's14-gate-pillar', x: 3425, y: 0, w: 140, h: 480, kind: 'stone' },
    ],
    teleporters: [
      { id: 'tp-s14-1', ax: 300, ay: 745, bx: 420, by: 405, color: '#38BDF8' },
      { id: 'tp-s14-2', ax: 2680, ay: 645, bx: 2945, by: 450, color: '#F472B6' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s14-1', x: 1840, y: 750, r: 28 },
      { id: 'mush-s14-2', x: 3220, y: 690, r: 28 },
    ],
    briars: [
      { id: 'briar-s14-1', x: 1580, y: 570, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s14-moon1', kind: 'lunar', x: 710, y: 390, linksTo: 'bridge-s14-1' },
      { id: 'totem-s14-moon2', kind: 'lunar', x: 2080, y: 688, linksTo: 'bridge-s14-2' },
      { id: 'totem-s14-sun-bless', kind: 'solar', x: 1880, y: 502, linksTo: 'blessing' },
      { id: 'totem-s14-sun1', kind: 'solar', x: 2945, y: 437, linksTo: 'gate-s14' },
      { id: 'totem-s14-moon3', kind: 'lunar', x: 3220, y: 405, linksTo: 'gate-s14' },
    ],
    bridges: [
      { id: 'bridge-s14-1', x: 850, y: 765, w: 380, h: 24, requiresTotemId: 'totem-s14-moon1' },
      { id: 'bridge-s14-2', x: 2130, y: 720, w: 350, h: 24, requiresTotemId: 'totem-s14-moon2' },
    ],
    gates: [
      {
        id: 'gate-s14',
        x: 3470,
        y: 480,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s14-sun1', 'totem-s14-moon3'],
      },
    ],
    hazards: [
      { id: 'abyss-s14', x: -200, y: 985, w: 4150, h: 120, kind: 'abyss' },
      { id: 'beam-s14-1', x: 1360, y: 540, w: 22, h: 210, kind: 'pulseBeam', period: 3.6, offset: 0.4, activeRatio: 0.4 },
    ],
    shards: [
      { id: 's14-s1', x: 520, y: 400 },
      { id: 's14-s2', x: 620, y: 400 },
      { id: 's14-s3', x: 1000, y: 715 },
      { id: 's14-s4', x: 1120, y: 715 },
      { id: 's14-s5', x: 1450, y: 700 },
      { id: 's14-s6', x: 1820, y: 510 },
      { id: 's14-s7', x: 1940, y: 510 },
      { id: 's14-s8', x: 2260, y: 670 },
      { id: 's14-s9', x: 2370, y: 670 },
      { id: 's14-s10', x: 2890, y: 445 },
      { id: 's14-s11', x: 3170, y: 415 },
      { id: 's14-s12', x: 3270, y: 415 },
      { id: 's14-s13', x: 3590, y: 640 },
    ],
    checkpoints: [
      { id: 's14-cp1', x: 1275, y: 750 },
      { id: 's14-cp2', x: 2540, y: 690 },
    ],
    enemies: [
      { id: 's14-e1', x: 640, y: 740, patrolMinX: 480, patrolMaxX: 790, affinity: 'solar', hp: 68 },
      { id: 's14-e2', x: 1970, y: 700, patrolMinX: 1910, patrolMaxX: 2050, affinity: 'lunar', hp: 70, kind: 'chaser', flyAmp: 16 },
      { id: 's14-e3', x: 3040, y: 640, patrolMinX: 2880, patrolMaxX: 3140, affinity: 'solar', hp: 70, kind: 'shooter', shootInterval: 2.5 },
    ],
    portal: {
      x: 3665,
      y: 620,
      requiresGateId: 'gate-s14',
    },
    hints: [
      { x: 250, text: 'เข้าวงแหวนวาร์ปสีฟ้าเพื่อวาร์ปขึ้นห้องผลึกด้านบน แล้วให้ LUNA เปิดสะพาน!' },
      { x: 1500, text: 'SOLA เผาเถาวัลย์ด้านล่างและเหยียบเห็ดรับพรฟื้นฟูพลังชีวิตด้านบน!' },
      { x: 2630, text: 'วาร์ปสีชมพูพา SOLA ขึ้นไปจุดเสาตะวัน ส่วน LUNA เหยียบเห็ดขึ้นจุดผลึกสีฟ้า!' },
    ],
  },

  // =========================================================================
  // STAGE 15 (ACT 14): TEMPEST SPIRE — MINI-BOSS 2 (Biome: skytemple)
  // Boss: Ignis Tempest (Phoenix style) + Wind Updrafts + 3-tier Arena
  // =========================================================================
  {
    id: 14,
    stageNumber: 15,
    name: 'Tempest Spire',
    thaiName: 'หอคอยวายุอัคคี',
    subtitle: 'ด่าน 15/20 — ปราบมินิบอสฟีนิกซ์วายุ "อิกนิส เทมเพสต์"',
    biome: 'skytemple',
    objective: 'ร่วมใจปราบ "อิกนิส เทมเพสต์" ด้วยกระแสลมและเห็ดเด้ง เพื่อเปิดประตูสู่วิหารเมฆา',
    stageHints: [
      'กระแสลมทั้งสองข้างและเห็ดเด้ง 3 จุดช่วยให้ขึ้นไปยืนแป้นชั้นสามยิงบอสได้ทันที!',
      'อิกนิส เทมเพสต์จะยิงลูกพลังแบบเกลียวและพัดกระจาย ใช้ลมลอยหลบกลางอากาศได้',
      'เมื่อบอสกางเกราะวายุตอนเลือด 50% ให้ SOLA จุดเสาซ้าย และ LUNA จุดผลึกขวาพร้อมกัน!',
    ],
    width: 1800,
    height: 950,
    spawns: {
      sola: { x: 250, y: 730 },
      luna: { x: 345, y: 730 },
    },
    waterfalls: [
      { id: 's15-wf1', x: 200, y: 70, w: 140, h: 880 },
      { id: 's15-wf2', x: 1460, y: 70, w: 140, h: 880 },
    ],
    platforms: [
      { id: 's15-floor', x: 0, y: 780, w: 1800, h: 170, kind: 'sanctuary' },
      { id: 's15-left-low', x: 170, y: 660, w: 230, h: 28, kind: 'sanctuary' },
      { id: 's15-right-low', x: 1400, y: 660, w: 230, h: 28, kind: 'sanctuary' },
      { id: 's15-left-high', x: 360, y: 490, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's15-right-high', x: 1200, y: 490, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's15-center', x: 750, y: 590, w: 300, h: 28, kind: 'sanctuary' },
    ],
    windZones: [
      { id: 'w-s15-1', x: 55, y: 360, w: 110, h: 420, forceY: -1950, forceX: 40 },
      { id: 'w-s15-2', x: 1635, y: 360, w: 110, h: 420, forceY: -1950, forceX: -40 },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s15-1', x: 470, y: 780, r: 28 },
      { id: 'mush-s15-2', x: 1330, y: 780, r: 28 },
      { id: 'mush-s15-3', x: 790, y: 780, r: 28 },
    ],
    briars: [],
    totems: [
      { id: 's15-totem-sun', kind: 'solar', x: 475, y: 432, linksTo: 'boss-shield', bossTotem: true },
      { id: 's15-totem-moon', kind: 'lunar', x: 1325, y: 432, linksTo: 'boss-shield', bossTotem: true },
    ],
    bridges: [],
    gates: [],
    hazards: [
      { id: 'abyss-s15', x: -200, y: 920, w: 2200, h: 110, kind: 'abyss' },
    ],
    shards: [
      { id: 's15-s1', x: 250, y: 610 },
      { id: 's15-s2', x: 340, y: 610 },
      { id: 's15-s3', x: 430, y: 440 },
      { id: 's15-s4', x: 530, y: 440 },
      { id: 's15-s5', x: 830, y: 540 },
      { id: 's15-s6', x: 970, y: 540 },
      { id: 's15-s7', x: 1270, y: 440 },
      { id: 's15-s8', x: 1370, y: 440 },
      { id: 's15-s9', x: 1460, y: 610 },
      { id: 's15-s10', x: 1550, y: 610 },
    ],
    checkpoints: [
      { id: 's15-cp1', x: 900, y: 780 },
    ],
    enemies: [],
    boss: {
      name: 'Ignis Tempest',
      thaiName: 'อิกนิส เทมเพสต์ — มินิบอสฟีนิกซ์วายุ',
      x: 900,
      y: 325,
      maxHp: 300,
      style: 'phoenix',
      attackPattern: 'spiral',
      isMiniBoss: true,
      shieldThresholds: [0.5],
      sunTotemId: 's15-totem-sun',
      moonTotemId: 's15-totem-moon',
    },
    portal: {
      x: 900,
      y: 710,
      requiresBossDefeated: true,
    },
    hints: [
      { x: 260, text: 'เหยียบเห็ดกลางลานหรือใช้ลมริมหอคอย พุ่งขึ้นแป้นชั้นสามยิงฟีนิกซ์วายุ!' },
      { x: 820, text: 'เมื่ออิกนิส เทมเพสต์กางเกราะ ให้จุดเสาซ้าย-ขวาพร้อมกันเพื่อทำลายเกราะ!' },
    ],
  },

  // =========================================================================
  // STAGE 16 (ACT 15): CLOUDWIND BRIDGES (Biome: skytemple)
  // Mechanics: Wind Updrafts + Phase Platforms + Moving Platforms over Sky
  // =========================================================================
  {
    id: 15,
    stageNumber: 16,
    name: 'Cloudwind Bridges',
    thaiName: 'สะพานเมฆาสวรรค์',
    subtitle: 'ด่าน 16/20 — ทะเลเมฆา ลมส่ง และแท่นแสงสลับจังหวะ',
    biome: 'skytemple',
    objective: 'โบยบินผ่านสะพานเมฆาด้วยกระแสลมและแท่นสลับเฟส มุ่งสู่หอนาฬิกา',
    stageHints: [
      'กระแสลมกลางทะเลเมฆพยุงตัวขึ้นสูงและพาข้ามเหวยาวได้สบาย',
      'จับจังหวะแท่นสลับสีทอง-ฟ้าคู่กับแท่นลอยเคลื่อนที่เพื่อข้ามหุบเมฆ',
      'อย่าลืมเก็บพรฟื้นพลังจากเสาตะวันบนแท่นเห็ดกลางทาง!',
    ],
    width: 3900,
    height: 1020,
    spawns: {
      sola: { x: 120, y: 730 },
      luna: { x: 210, y: 730 },
    },
    waterfalls: [
      { id: 's16-wf1', x: 1490, y: 60, w: 200, h: 960 },
      { id: 's16-wf2', x: 2910, y: 60, w: 195, h: 960 },
    ],
    platforms: [
      { id: 's16-p0', x: 0, y: 780, w: 500, h: 240, kind: 'sanctuary' },
      { id: 's16-p1', x: 1080, y: 710, w: 460, h: 310, kind: 'sanctuary' },
      { id: 's16-p2', x: 1850, y: 690, w: 660, h: 330, kind: 'sanctuary' },
      { id: 's16-p2-hi', x: 2050, y: 500, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's16-p3', x: 3120, y: 620, w: 780, h: 400, kind: 'sanctuary' },
      { id: 's16-p3-mid', x: 3175, y: 525, w: 115, h: 26, kind: 'sanctuary' },
      { id: 's16-p3-hi', x: 3255, y: 425, w: 220, h: 28, kind: 'sanctuary' },
      { id: 's16-gate-pillar', x: 3550, y: 0, w: 140, h: 410, kind: 'stone' },
    ],
    phasePlatforms: [
      { id: 'pp-s16-1', x: 560, y: 745, w: 150, h: 26, phase: 'solar', period: 4.4 },
      { id: 'pp-s16-2', x: 860, y: 720, w: 150, h: 26, phase: 'lunar', period: 4.4 },
      { id: 'pp-s16-3', x: 2590, y: 665, w: 155, h: 26, phase: 'solar', period: 4.4 },
      { id: 'pp-s16-4', x: 2860, y: 640, w: 165, h: 26, phase: 'lunar', period: 4.4 },
    ],
    movingPlatforms: [],
    windZones: [
      { id: 'w-s16-1', x: 720, y: 420, w: 130, h: 520, forceY: -1900, forceX: 65 },
      { id: 'w-s16-2', x: 2745, y: 380, w: 120, h: 540, forceY: -1950, forceX: 70 },
    ],
    mushrooms: [
      { id: 'mush-s16-1', x: 2130, y: 690, r: 28 },
      { id: 'mush-s16-2', x: 3365, y: 620, r: 28 },
    ],
    briars: [],
    totems: [
      { id: 'totem-s16-moon1', kind: 'lunar', x: 1480, y: 648, linksTo: 'bridge-s16-1' },
      { id: 'totem-s16-sun-bless', kind: 'solar', x: 2170, y: 442, linksTo: 'blessing' },
      { id: 'totem-s16-sun1', kind: 'solar', x: 3460, y: 562, linksTo: 'gate-s16' },
      { id: 'totem-s16-moon2', kind: 'lunar', x: 3365, y: 365, linksTo: 'gate-s16' },
    ],
    bridges: [
      { id: 'bridge-s16-1', x: 1530, y: 700, w: 330, h: 24, requiresTotemId: 'totem-s16-moon1' },
    ],
    gates: [
      {
        id: 'gate-s16',
        x: 3595,
        y: 410,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s16-sun1', 'totem-s16-moon2'],
      },
    ],
    hazards: [
      { id: 'abyss-s16', x: -200, y: 985, w: 4300, h: 120, kind: 'abyss' },
      { id: 'beam-s16-1', x: 2350, y: 480, w: 22, h: 210, kind: 'pulseBeam', period: 3.4, offset: 0, activeRatio: 0.42 },
    ],
    shards: [
      { id: 's16-s1', x: 330, y: 730 },
      { id: 's16-s2', x: 635, y: 695 },
      { id: 's16-s3', x: 785, y: 560 },
      { id: 's16-s4', x: 935, y: 670 },
      { id: 's16-s5', x: 1270, y: 660 },
      { id: 's16-s6', x: 1690, y: 650 },
      { id: 's16-s7', x: 2110, y: 450 },
      { id: 's16-s8', x: 2230, y: 450 },
      { id: 's16-s9', x: 2665, y: 615 },
      { id: 's16-s10', x: 2805, y: 510 },
      { id: 's16-s11', x: 2940, y: 590 },
      { id: 's16-s12', x: 3315, y: 375 },
      { id: 's16-s13', x: 3415, y: 375 },
      { id: 's16-s14', x: 3730, y: 570 },
    ],
    checkpoints: [
      { id: 's16-cp1', x: 1140, y: 710 },
      { id: 's16-cp2', x: 1910, y: 690 },
    ],
    enemies: [
      { id: 's16-e1', x: 1320, y: 660, patrolMinX: 1190, patrolMaxX: 1430, affinity: 'lunar', hp: 70, kind: 'chaser', flyAmp: 20 },
      { id: 's16-e2', x: 1990, y: 640, patrolMinX: 1900, patrolMaxX: 2070, affinity: 'solar', hp: 72, kind: 'shooter', shootInterval: 2.5 },
      { id: 's16-e3', x: 3250, y: 570, patrolMinX: 3160, patrolMaxX: 3310, affinity: 'lunar', hp: 72, kind: 'chaser', flyAmp: 16 },
    ],
    portal: {
      x: 3810,
      y: 550,
      requiresGateId: 'gate-s16',
    },
    hints: [
      { x: 430, text: 'สลับข้ามแท่นสีทอง-ฟ้าผสานกระแสลมกลางทะเลเมฆา!' },
      { x: 1420, text: 'LUNA เสกสะพานแสง แล้วระวังเลเซอร์จังหวะตรงเกาะกลาง' },
      { x: 3150, text: 'เหยียบเห็ดขึ้นจุดผลึกสีฟ้าเปิดประตูสู่หอนาฬิกาสุริยันจันทรา!' },
    ],
  },

  // =========================================================================
  // STAGE 17 (ACT 16): SUN-MOON CLOCKWORK (Biome: skytemple)
  // Mechanics: Dual Teleporters + Lasers + 3-Totem Gate + Mixed Enemies
  // =========================================================================
  {
    id: 16,
    stageNumber: 17,
    name: 'Sun-Moon Clockwork',
    thaiName: 'หอนาฬิกาสุริยันจันทรา',
    subtitle: 'ด่าน 17/20 — วาร์ปข้ามหอคอย เลเซอร์คู่ และผนึก 3 เสา',
    biome: 'skytemple',
    objective: 'ผสานวาร์ปมิติ 2 คู่ ฝ่าลำแสงนาฬิกา และปลดผนึก 3 เสาเพื่อเข้าสู่เขตเอกภพ',
    stageHints: [
      'หอนาฬิกามีวงแหวนวาร์ป 2 คู่ช่วยข้ามกำแพงเลเซอร์และขึ้นหอคอยสูงได้อย่างรวดเร็ว',
      'ประตูท้ายด่านต้องจุดครบ 3 เสา (ตะวัน 2 ต้น + จันทรา 1 ต้น) มีเห็ดเด้งรองรับทั้งสองฝั่ง!',
      'ศัตรูป้อมปืนและภูตโฉบทำงานร่วมกัน ใช้พลังที่ตรงแกนกลางเพื่อลดเวลาปะทะ',
    ],
    width: 3900,
    height: 1040,
    spawns: {
      sola: { x: 120, y: 740 },
      luna: { x: 210, y: 740 },
    },
    waterfalls: [
      { id: 's17-wf1', x: 980, y: 60, w: 190, h: 980 },
      { id: 's17-wf2', x: 2160, y: 60, w: 195, h: 980 },
    ],
    platforms: [
      { id: 's17-p0', x: 0, y: 790, w: 880, h: 250, kind: 'sanctuary' },
      { id: 's17-arch0', x: 430, y: 0, w: 155, h: 610, kind: 'stone' },
      { id: 's17-p1', x: 1220, y: 740, w: 860, h: 300, kind: 'sanctuary' },
      { id: 's17-p1-vault', x: 1380, y: 455, w: 460, h: 28, kind: 'sanctuary' },
      { id: 's17-p2', x: 2420, y: 680, w: 560, h: 360, kind: 'sanctuary' },
      { id: 's17-p3', x: 3090, y: 640, w: 810, h: 400, kind: 'sanctuary' },
      { id: 's17-p3-left-hi', x: 3120, y: 445, w: 185, h: 28, kind: 'sanctuary' },
      { id: 's17-p3-right-hi', x: 3340, y: 445, w: 185, h: 28, kind: 'sanctuary' },
      { id: 's17-gate-pillar', x: 3565, y: 0, w: 140, h: 430, kind: 'stone' },
    ],
    teleporters: [
      { id: 'tp-s17-1', ax: 1320, ay: 695, bx: 1450, by: 410, color: '#F59E0B' },
      { id: 'tp-s17-2', ax: 2860, ay: 635, bx: 3170, by: 595, color: '#38BDF8' },
    ],
    movingPlatforms: [
      { id: 'mp-s17-1', x: 2215, y: 710, w: 145, h: 26, dx: 0, dy: -65, speed: 1.15, phase: 0.5 },
    ],
    mushrooms: [
      { id: 'mush-s17-1', x: 3210, y: 640, r: 28 },
      { id: 'mush-s17-2', x: 3430, y: 640, r: 28 },
    ],
    briars: [
      { id: 'briar-s17-1', x: 485, y: 610, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s17-moon1', kind: 'lunar', x: 820, y: 728, linksTo: 'bridge-s17-1' },
      { id: 'totem-s17-sun-bless', kind: 'solar', x: 1620, y: 397, linksTo: 'blessing' },
      { id: 'totem-s17-sun1', kind: 'solar', x: 3210, y: 387, linksTo: 'gate-s17' },
      { id: 'totem-s17-moon2', kind: 'lunar', x: 3430, y: 385, linksTo: 'gate-s17' },
      { id: 'totem-s17-sun2', kind: 'solar', x: 3500, y: 582, linksTo: 'gate-s17' },
    ],
    bridges: [
      { id: 'bridge-s17-1', x: 870, y: 765, w: 360, h: 24, requiresTotemId: 'totem-s17-moon1' },
    ],
    gates: [
      {
        id: 'gate-s17',
        x: 3610,
        y: 430,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s17-sun1', 'totem-s17-moon2', 'totem-s17-sun2'],
      },
    ],
    hazards: [
      { id: 'abyss-s17', x: -200, y: 1005, w: 4300, h: 120, kind: 'abyss' },
      { id: 'beam-s17-1', x: 1620, y: 530, w: 22, h: 210, kind: 'pulseBeam', period: 3.3, offset: 0, activeRatio: 0.44 },
      { id: 'beam-s17-2', x: 1840, y: 530, w: 22, h: 210, kind: 'pulseBeam', period: 3.3, offset: 1.65, activeRatio: 0.44 },
      { id: 'spike-s17-1', x: 2620, y: 662, w: 72, h: 18, kind: 'spikes' },
    ],
    shards: [
      { id: 's17-s1', x: 320, y: 740 },
      { id: 's17-s2', x: 675, y: 740 },
      { id: 's17-s3', x: 1020, y: 715 },
      { id: 's17-s4', x: 1540, y: 405 },
      { id: 's17-s5', x: 1700, y: 405 },
      { id: 's17-s6', x: 1730, y: 690 },
      { id: 's17-s7', x: 2285, y: 600 },
      { id: 's17-s8', x: 2520, y: 630 },
      { id: 's17-s9', x: 2770, y: 630 },
      { id: 's17-s10', x: 3175, y: 395 },
      { id: 's17-s11', x: 3255, y: 395 },
      { id: 's17-s12', x: 3395, y: 395 },
      { id: 's17-s13', x: 3475, y: 395 },
      { id: 's17-s14', x: 3735, y: 590 },
    ],
    checkpoints: [
      { id: 's17-cp1', x: 1265, y: 740 },
      { id: 's17-cp2', x: 2475, y: 680 },
    ],
    enemies: [
      { id: 's17-e1', x: 690, y: 740, patrolMinX: 590, patrolMaxX: 780, affinity: 'lunar', hp: 72, kind: 'chaser', flyAmp: 18 },
      { id: 's17-e2', x: 1960, y: 690, patrolMinX: 1890, patrolMaxX: 2040, affinity: 'solar', hp: 74, kind: 'shooter', shootInterval: 2.4 },
      { id: 's17-e3', x: 2770, y: 630, patrolMinX: 2710, patrolMaxX: 2820, affinity: 'lunar', hp: 74, kind: 'shooter', shootInterval: 2.4 },
    ],
    portal: {
      x: 3810,
      y: 570,
      requiresGateId: 'gate-s17',
    },
    hints: [
      { x: 360, text: 'SOLA เผาเถาวัลย์เงา แล้วให้ LUNA จุดผลึกสีฟ้าเปิดสะพานข้ามหอคอย!' },
      { x: 1275, text: 'เข้าวาร์ปสีทองขึ้นชั้นบนหลบเลเซอร์คู่และรับพรฟื้นฟูพลังชีวิต!' },
      { x: 3110, text: 'จุดผนึกครบ 3 เสา (ตะวัน 2 + จันทรา 1) เพื่อเปิดประตูสู่เอกภพ!' },
    ],
  },

  // =========================================================================
  // STAGE 18 (ACT 17): STARLIGHT DRIFT (Biome: cosmos)
  // New Mechanics: Low-Gravity Cosmic Zones!
  // =========================================================================
  {
    id: 17,
    stageNumber: 18,
    name: 'Starlight Drift',
    thaiName: 'ธาราแห่งดวงดาว',
    subtitle: 'ด่าน 18/20 — โซนไร้แรงโน้มถ่วงกลางเอกภพเนบิวลา',
    biome: 'cosmos',
    objective: 'ลอยตัวข้ามเกาะดวงดาวในโซนแรงโน้มถ่วงต่ำ หลบภูตอวกาศ และเปิดประตูมิติ',
    stageHints: [
      'พื้นที่สีม่วงเรืองแสงคือ "โซนแรงโน้มถ่วงต่ำ" — กระโดดได้สูงและลอยตัวกลางอากาศได้นานขึ้นเกือบ 2 เท่า!',
      'ใช้แรงโน้มถ่วงต่ำควบคู่กับแท่นสลับเฟสเพื่อร่อนข้ามห้วงอวกาศได้อย่างนุ่มนวล',
      'ภูตอวกาศจะบินโฉบขึ้น-ลง รอจังหวะให้อยู่ระดับเดียวกับตัวแล้วยิงธาตุที่แพ้ทาง!',
    ],
    width: 3900,
    height: 1040,
    spawns: {
      sola: { x: 120, y: 740 },
      luna: { x: 210, y: 740 },
    },
    waterfalls: [],
    platforms: [
      { id: 's18-p0', x: 0, y: 790, w: 540, h: 250, kind: 'sanctuary' },
      { id: 's18-p1', x: 1120, y: 700, w: 660, h: 340, kind: 'sanctuary' },
      { id: 's18-p1-hi', x: 1280, y: 500, w: 230, h: 28, kind: 'sanctuary' },
      { id: 's18-p2', x: 2240, y: 660, w: 600, h: 380, kind: 'sanctuary' },
      { id: 's18-p3', x: 3180, y: 620, w: 720, h: 420, kind: 'sanctuary' },
      { id: 's18-p3-hi', x: 3250, y: 425, w: 220, h: 28, kind: 'sanctuary' },
      { id: 's18-gate-pillar', x: 3550, y: 0, w: 140, h: 410, kind: 'stone' },
    ],
    gravityZones: [
      { id: 'gz-s18-1', x: 480, y: 180, w: 700, h: 760, gravityScale: 0.52 },
      { id: 'gz-s18-2', x: 1760, y: 160, w: 560, h: 780, gravityScale: 0.52 },
      { id: 'gz-s18-3', x: 2780, y: 160, w: 460, h: 780, gravityScale: 0.52 },
    ],
    phasePlatforms: [
      { id: 'pp-s18-1', x: 640, y: 730, w: 160, h: 26, phase: 'solar', period: 4.6 },
      { id: 'pp-s18-2', x: 890, y: 690, w: 160, h: 26, phase: 'lunar', period: 4.6 },
      { id: 'pp-s18-3', x: 2920, y: 645, w: 175, h: 26, phase: 'solar', period: 4.6 },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s18-1', x: 1350, y: 700, r: 28 },
      { id: 'mush-s18-2', x: 3360, y: 620, r: 28 },
    ],
    briars: [],
    totems: [
      { id: 'totem-s18-moon1', kind: 'lunar', x: 1720, y: 638, linksTo: 'bridge-s18-1' },
      { id: 'totem-s18-sun-bless', kind: 'solar', x: 1395, y: 442, linksTo: 'blessing' },
      { id: 'totem-s18-sun1', kind: 'solar', x: 3455, y: 562, linksTo: 'gate-s18' },
      { id: 'totem-s18-moon2', kind: 'lunar', x: 3360, y: 365, linksTo: 'gate-s18' },
    ],
    bridges: [
      { id: 'bridge-s18-1', x: 1780, y: 685, w: 470, h: 24, requiresTotemId: 'totem-s18-moon1' },
    ],
    gates: [
      {
        id: 'gate-s18',
        x: 3595,
        y: 410,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s18-sun1', 'totem-s18-moon2'],
      },
    ],
    hazards: [
      { id: 'abyss-s18', x: -200, y: 1005, w: 4300, h: 120, kind: 'abyss' },
      { id: 'beam-s18-1', x: 2540, y: 450, w: 22, h: 210, kind: 'pulseBeam', period: 3.2, offset: 0.5, activeRatio: 0.42 },
    ],
    shards: [
      { id: 's18-s1', x: 330, y: 740 },
      { id: 's18-s2', x: 720, y: 615 },
      { id: 's18-s3', x: 970, y: 570 },
      { id: 's18-s4', x: 1340, y: 450 },
      { id: 's18-s5', x: 1450, y: 450 },
      { id: 's18-s6', x: 1940, y: 580 },
      { id: 's18-s7', x: 2090, y: 580 },
      { id: 's18-s8', x: 2380, y: 610 },
      { id: 's18-s9', x: 2700, y: 610 },
      { id: 's18-s10', x: 3005, y: 545 },
      { id: 's18-s11', x: 3310, y: 375 },
      { id: 's18-s12', x: 3410, y: 375 },
      { id: 's18-s13', x: 3730, y: 570 },
    ],
    checkpoints: [
      { id: 's18-cp1', x: 1180, y: 700 },
      { id: 's18-cp2', x: 2300, y: 660 },
    ],
    enemies: [
      { id: 's18-e1', x: 1580, y: 650, patrolMinX: 1470, patrolMaxX: 1680, affinity: 'solar', hp: 76, kind: 'chaser', flyAmp: 26 },
      { id: 's18-e2', x: 2420, y: 610, patrolMinX: 2340, patrolMaxX: 2500, affinity: 'lunar', hp: 76, kind: 'chaser', flyAmp: 24 },
      { id: 's18-e3', x: 2730, y: 610, patrolMinX: 2610, patrolMaxX: 2800, affinity: 'solar', hp: 78, kind: 'shooter', shootInterval: 2.3 },
    ],
    portal: {
      x: 3810,
      y: 550,
      requiresGateId: 'gate-s18',
    },
    hints: [
      { x: 430, text: 'เข้าสู่โซนแรงโน้มถ่วงต่ำ! กดกระโดดแล้วลอยตัวร่อนข้ามห้วงอวกาศ!' },
      { x: 1660, text: 'LUNA เสกสะพานแสง หรือลอยตัวกลางโซนแรงโน้มถ่วงต่ำข้ามไปก็ได้!' },
      { x: 3190, text: 'จุดทั้งสองเสาหน้าประตูเพื่อเข้าสู่เขาวงกตเนบิวลา ด่าน 19!' },
    ],
  },

  // =========================================================================
  // STAGE 19 (ACT 18): ASTRAL LABYRINTH (Biome: cosmos)
  // Grand Gauntlet combining all new mechanics before Final Boss Stage 20
  // =========================================================================
  {
    id: 18,
    stageNumber: 19,
    name: 'Astral Labyrinth',
    thaiName: 'เขาวงกตเนบิวลา',
    subtitle: 'ด่าน 19/20 — บททดสอบรวมทุกพลังก่อนศึกสุดท้าย',
    biome: 'cosmos',
    objective: 'ผสานทุกทักษะ—วาร์ปมิติ ลมส่ง แรงโน้มถ่วงต่ำ แท่นสลับเฟส—ปลดผนึก 3 เสาสู่วิหารจักรวาล',
    stageHints: [
      'ด่านนี้รวมเมคานิกใหม่ทั้งหมด: วาร์ปมิติ ลมส่ง แรงโน้มถ่วงต่ำ แท่นสลับเฟส และเลเซอร์จังหวะ!',
      'เก็บพรฟื้นพลังจากเสาตะวันบนแท่นเห็ดกลางด่านเพื่อเติมเลือดก่อนปะทะผู้คุ้มกัน',
      'ผ่านด่านนี้แล้วคือศึกตัดสินกับ "เอเธอเรียน — จักรพรรดิแห่งเอกภพ" ในด่าน 20!',
    ],
    width: 4000,
    height: 1050,
    spawns: {
      sola: { x: 120, y: 740 },
      luna: { x: 210, y: 740 },
    },
    waterfalls: [],
    platforms: [
      { id: 's19-p0', x: 0, y: 790, w: 680, h: 260, kind: 'sanctuary' },
      { id: 's19-arch0', x: 370, y: 0, w: 155, h: 610, kind: 'stone' },
      { id: 's19-p1', x: 1220, y: 730, w: 720, h: 320, kind: 'sanctuary' },
      { id: 's19-p1-hi', x: 1410, y: 535, w: 240, h: 28, kind: 'sanctuary' },
      { id: 's19-p2', x: 2360, y: 670, w: 620, h: 380, kind: 'sanctuary' },
      { id: 's19-p3', x: 3180, y: 630, w: 820, h: 420, kind: 'sanctuary' },
      { id: 's19-p3-left-hi', x: 3210, y: 435, w: 185, h: 28, kind: 'sanctuary' },
      { id: 's19-p3-right-hi', x: 3440, y: 435, w: 185, h: 28, kind: 'sanctuary' },
      { id: 's19-gate-pillar', x: 3670, y: 0, w: 140, h: 420, kind: 'stone' },
    ],
    gravityZones: [
      { id: 'gz-s19-1', x: 1920, y: 170, w: 480, h: 780, gravityScale: 0.52 },
    ],
    windZones: [
      { id: 'w-s19-1', x: 960, y: 390, w: 180, h: 560, forceY: -1950, forceX: 85 },
    ],
    phasePlatforms: [
      { id: 'pp-s19-1', x: 740, y: 760, w: 170, h: 26, phase: 'solar', period: 4.2 },
      { id: 'pp-s19-2', x: 2055, y: 700, w: 175, h: 26, phase: 'lunar', period: 4.2 },
    ],
    teleporters: [
      { id: 'tp-s19-1', ax: 2900, ay: 625, bx: 3240, by: 585, color: '#C084FC' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s19-1', x: 1480, y: 730, r: 28 },
      { id: 'mush-s19-2', x: 3300, y: 630, r: 28 },
      { id: 'mush-s19-3', x: 3530, y: 630, r: 28 },
    ],
    briars: [
      { id: 'briar-s19-1', x: 425, y: 610, w: 48, h: 180 },
    ],
    totems: [
      { id: 'totem-s19-moon1', kind: 'lunar', x: 1885, y: 668, linksTo: 'bridge-s19-1' },
      { id: 'totem-s19-sun-bless', kind: 'solar', x: 1530, y: 477, linksTo: 'blessing' },
      { id: 'totem-s19-sun1', kind: 'solar', x: 3300, y: 377, linksTo: 'gate-s19' },
      { id: 'totem-s19-moon2', kind: 'lunar', x: 3530, y: 375, linksTo: 'gate-s19' },
      { id: 'totem-s19-sun2', kind: 'solar', x: 3600, y: 572, linksTo: 'gate-s19' },
    ],
    bridges: [
      { id: 'bridge-s19-1', x: 1930, y: 705, w: 440, h: 24, requiresTotemId: 'totem-s19-moon1' },
    ],
    gates: [
      {
        id: 'gate-s19',
        x: 3715,
        y: 420,
        w: 54,
        h: 210,
        requiresTotemIds: ['totem-s19-sun1', 'totem-s19-moon2', 'totem-s19-sun2'],
      },
    ],
    hazards: [
      { id: 'abyss-s19', x: -200, y: 1015, w: 4400, h: 120, kind: 'abyss' },
      { id: 'beam-s19-1', x: 1690, y: 520, w: 22, h: 210, kind: 'pulseBeam', period: 3.1, offset: 0, activeRatio: 0.44 },
      { id: 'beam-s19-2', x: 2630, y: 460, w: 22, h: 210, kind: 'pulseBeam', period: 3.1, offset: 1.4, activeRatio: 0.44 },
      { id: 'spike-s19-1', x: 2490, y: 652, w: 72, h: 18, kind: 'spikes' },
    ],
    shards: [
      { id: 's19-s1', x: 290, y: 740 },
      { id: 's19-s2', x: 825, y: 705 },
      { id: 's19-s3', x: 1050, y: 550 },
      { id: 's19-s4', x: 1470, y: 485 },
      { id: 's19-s5', x: 1590, y: 485 },
      { id: 's19-s6', x: 2145, y: 600 },
      { id: 's19-s7', x: 2440, y: 620 },
      { id: 's19-s8', x: 2770, y: 620 },
      { id: 's19-s9', x: 3260, y: 385 },
      { id: 's19-s10', x: 3340, y: 385 },
      { id: 's19-s11', x: 3490, y: 385 },
      { id: 's19-s12', x: 3570, y: 385 },
      { id: 's19-s13', x: 3835, y: 580 },
    ],
    checkpoints: [
      { id: 's19-cp1', x: 1275, y: 730 },
      { id: 's19-cp2', x: 2415, y: 670 },
    ],
    enemies: [
      { id: 's19-e1', x: 1350, y: 680, patrolMinX: 1265, patrolMaxX: 1425, affinity: 'lunar', hp: 78, kind: 'chaser', flyAmp: 22 },
      { id: 's19-e2', x: 1800, y: 680, patrolMinX: 1735, patrolMaxX: 1855, affinity: 'solar', hp: 78, kind: 'shooter', shootInterval: 2.3 },
      { id: 's19-e3', x: 2775, y: 620, patrolMinX: 2685, patrolMaxX: 2855, affinity: 'lunar', hp: 80, kind: 'shooter', shootInterval: 2.2 },
    ],
    portal: {
      x: 3910,
      y: 560,
      requiresGateId: 'gate-s19',
    },
    hints: [
      { x: 320, text: 'SOLA เผาเถาวัลย์ แล้วก้าวข้ามแท่นสีทองเข้าสู่กระแสลมพุ่งข้ามห้วงดาว!' },
      { x: 1800, text: 'ข้ามโซนแรงโน้มถ่วงต่ำแล้วใช้วาร์ปสีม่วงเข้าสู่ลานประตูสุดท้าย!' },
      { x: 3220, text: 'ปลดผนึก 3 เสา (ตะวัน 2 + จันทรา 1) เพื่อเข้าสู่ศึกตัดสินด่าน 20!' },
    ],
  },

  // =========================================================================
  // STAGE 20 (ACT 19): THRONE OF AETHERION — FINAL BOSS (Biome: cosmos)
  // Boss: Aetherion (Cosmic Emperor, 3 phases, radial+fan attacks)
  // Arena: 3 tiers + Center Low-Gravity + Side Teleporters + 3 Mushrooms!
  // =========================================================================
  {
    id: 19,
    stageNumber: 20,
    name: 'Throne of Aetherion',
    thaiName: 'บัลลังก์แห่งเอกภพ',
    subtitle: 'ด่าน 20/20 — ศึกตัดสินจักรพรรดิแห่งเอกภพ "เอเธอเรียน"',
    biome: 'cosmos',
    objective: 'ร่วมใจปราบบอสใหญ่สุด "เอเธอเรียน" คืนความสมดุลแห่งแสงตะวันและจันทราแก่ทั้งเอกภพ!',
    stageHints: [
      'กลางลานเป็นโซนแรงโน้มถ่วงต่ำ ช่วยให้ลอยตัวหลบฝนดาวตกและยิงเอเธอเรียนได้ง่ายขึ้น!',
      'วงแหวนวาร์ปซ้าย-ขวาช่วยสลับฝั่งได้ทันที และเห็ดเด้ง 3 จุดส่งขึ้นแป้นชั้นสามได้ตรงๆ!',
      'บอสจะกางเกราะเอกภพ 2 รอบ (66% และ 33%): ให้ SOLA จุดเสาซ้าย และ LUNA จุดผลึกขวาพร้อมกัน!',
    ],
    width: 1800,
    height: 950,
    spawns: {
      sola: { x: 260, y: 730 },
      luna: { x: 360, y: 730 },
    },
    waterfalls: [],
    platforms: [
      { id: 's20-floor', x: 0, y: 780, w: 1800, h: 170, kind: 'sanctuary' },
      { id: 's20-left-low', x: 165, y: 660, w: 235, h: 28, kind: 'sanctuary' },
      { id: 's20-right-low', x: 1400, y: 660, w: 235, h: 28, kind: 'sanctuary' },
      { id: 's20-left-high', x: 350, y: 490, w: 250, h: 28, kind: 'sanctuary' },
      { id: 's20-right-high', x: 1200, y: 490, w: 250, h: 28, kind: 'sanctuary' },
      { id: 's20-center', x: 745, y: 590, w: 310, h: 28, kind: 'sanctuary' },
    ],
    gravityZones: [
      { id: 'gz-s20-center', x: 640, y: 150, w: 520, h: 630, gravityScale: 0.56 },
    ],
    teleporters: [
      { id: 'tp-s20-1', ax: 120, ay: 735, bx: 1680, by: 735, color: '#E879F9' },
    ],
    movingPlatforms: [],
    mushrooms: [
      { id: 'mush-s20-1', x: 470, y: 780, r: 28 },
      { id: 'mush-s20-2', x: 1330, y: 780, r: 28 },
      { id: 'mush-s20-3', x: 790, y: 780, r: 28 },
    ],
    briars: [],
    totems: [
      { id: 's20-totem-sun', kind: 'solar', x: 460, y: 432, linksTo: 'boss-shield', bossTotem: true },
      { id: 's20-totem-moon', kind: 'lunar', x: 1340, y: 432, linksTo: 'boss-shield', bossTotem: true },
    ],
    bridges: [],
    gates: [],
    hazards: [
      { id: 'abyss-s20', x: -200, y: 920, w: 2200, h: 120, kind: 'abyss' },
    ],
    shards: [
      { id: 's20-s1', x: 245, y: 610 },
      { id: 's20-s2', x: 335, y: 610 },
      { id: 's20-s3', x: 420, y: 440 },
      { id: 's20-s4', x: 520, y: 440 },
      { id: 's20-s5', x: 830, y: 540 },
      { id: 's20-s6', x: 970, y: 540 },
      { id: 's20-s7', x: 1280, y: 440 },
      { id: 's20-s8', x: 1380, y: 440 },
      { id: 's20-s9', x: 1465, y: 610 },
      { id: 's20-s10', x: 1555, y: 610 },
    ],
    checkpoints: [
      { id: 's20-cp1', x: 900, y: 780 },
    ],
    enemies: [],
    boss: {
      name: 'Aetherion',
      thaiName: 'เอเธอเรียน — จักรพรรดิแห่งเอกภพ',
      x: 900,
      y: 320,
      maxHp: 460,
      style: 'cosmic',
      attackPattern: 'cosmic',
      isMiniBoss: false,
      shieldThresholds: [0.66, 0.33],
      sunTotemId: 's20-totem-sun',
      moonTotemId: 's20-totem-moon',
    },
    portal: {
      x: 900,
      y: 710,
      requiresBossDefeated: true,
    },
    hints: [
      { x: 260, text: 'ใช้โซนแรงโน้มถ่วงต่ำกลางลานและเห็ดเด้งขึ้นแป้นชั้นสามเพื่อระดมยิงเอเธอเรียน!' },
      { x: 820, text: 'เมื่อเกราะเอกภพเปิด ให้จุดเสาตะวัน (ซ้าย) และผลึกจันทรา (ขวา) พร้อมกัน!' },
    ],
  },
];

/**
 * Deterministic evaluation of a moving platform's position & delta at serverTime (seconds).
 */
export function evaluateMovingPlatform(mp, timeSec) {
  const angle = timeSec * mp.speed + (mp.phase || 0);
  const s = Math.sin(angle);
  return {
    x: mp.x + mp.dx * s,
    y: mp.y + mp.dy * s,
    w: mp.w,
    h: mp.h,
  };
}

/**
 * Deterministic evaluation of a Sun/Moon phase platform at serverTime (seconds).
 * Returns { active, warning } where warning is true shortly before toggling.
 */
export function evaluatePhasePlatform(pp, timeSec) {
  const period = pp.period || 4.6;
  const half = period * 0.5;
  const t = ((timeSec % period) + period) % period;
  const isSolarTurn = t < half;
  const active = pp.phase === 'solar' ? isSolarTurn : !isSolarTurn;
  const timeToFlip = isSolarTurn ? half - t : period - t;
  const warning = timeToFlip < 0.7;
  return { active, warning, timeToFlip };
}

/**
 * Deterministic evaluation of a timed pulse laser hazard at serverTime (seconds).
 * Returns { active, telegraph } where telegraph warns 0.65s before firing.
 */
export function evaluatePulseBeam(beam, timeSec) {
  const period = beam.period || 3.5;
  const activeRatio = beam.activeRatio ?? 0.42;
  const offset = beam.offset || 0;
  const t = (((timeSec + offset) % period) + period) % period;
  const activeDur = period * activeRatio;
  const active = t < activeDur;
  const telegraph = !active && period - t < 0.65;
  return { active, telegraph };
}
