import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ACTS, evaluateMovingPlatform } from '../shared/levels.js';
import { PHYSICS } from '../shared/constants.js';
import { createWorldState } from '../shared/worldSimulation.js';
import { createPlayerEntity, stepPlayerPhysics } from '../public/js/physics.js';

const NO_INPUT = {
  moveX: 0,
  jumpHeld: false,
  jumpPressed: false,
  powerPressed: false,
  harmonyPressed: false,
  emotePressed: false,
  switchPressed: false,
};

describe('Fall recovery', () => {
  for (const role of ['sola', 'luna']) {
    it(`returns ${role} safely when a Stage 12 phase platform vanishes during invulnerability`, () => {
      const level = ACTS[11];
      const world = createWorldState(11, null, 0);
      world.activeCheckpoint = 's12-cp1';
      const platform = level.phasePlatforms[0];
      const player = createPlayerEntity(role, { x: platform.x + 50, y: platform.y - PHYSICS.PLAYER_H / 2 });
      player.grounded = true;
      player.invulnTimer = 1.4;
      for (let i = 0; i < 120; i++) {
        stepPlayerPhysics(player, NO_INPUT, level, world, null, 1 / 60, 2.4 + i / 60);
      }
      assert.equal(player.x, 1215, 'Fall must return to the active checkpoint');
      assert.ok(player.y < 730, 'Player must stay above the lava after recovery');
    });
  }

  it('recovers a player already below the map even while invulnerable', () => {
    const level = ACTS[11];
    const world = createWorldState(11, null, 0);
    const player = createPlayerEntity('luna', { x: 835, y: level.height + 200 });
    player.invulnTimer = 1;
    stepPlayerPhysics(player, NO_INPUT, level, world, null, 1 / 60, 3);
    assert.deepEqual({ x: player.x, y: player.y }, level.spawns.luna);
    assert.equal(player.vy, 0);
  });

  for (const invulnTimer of [0, 1]) {
    it(`recovers from lava with invulnTimer=${invulnTimer} and preserves damage immunity`, () => {
      const level = ACTS[11];
      const world = createWorldState(11, null, 0);
      const player = createPlayerEntity('sola', { x: 610, y: 950 });
      player.invulnTimer = invulnTimer;
      const events = stepPlayerPhysics(player, NO_INPUT, level, world, null, 1 / 60, 3);
      assert.deepEqual({ x: player.x, y: player.y }, level.spawns.sola);
      assert.equal(events.damaged, invulnTimer === 0, 'Only vulnerable players should take damage');
      assert.equal(player.grounded, false);
      assert.equal(player.doubleJumpAvailable, true);
    });
  }
});

describe('Platform & Mushroom Physics', () => {
  it('allows jumping straight up through one-way shelves and landing on top', () => {
    const level = ACTS[2]; // Stage 3
    const world = createWorldState(2, null, 0);
    // Spawn directly beneath s3-p3-mid (x: 3005..3115, y: 595, h: 26) standing on s3-p3 (y: 690)
    const p = createPlayerEntity('sola', { x: 3060, y: 690 - PHYSICS.PLAYER_H * 0.5 });
    p.grounded = true;

    // Jump upward without holding jump after first frame
    stepPlayerPhysics(p, { ...NO_INPUT, jumpPressed: true, jumpHeld: true }, level, world, null, 1 / 60, 0);
    assert.ok(p.vy < -500);

    let passedAboveShelf = false;
    let landedOnShelf = false;
    for (let i = 0; i < 90; i++) {
      stepPlayerPhysics(p, { ...NO_INPUT, jumpHeld: i < 20 }, level, world, null, 1 / 60, (i + 1) / 60);
      if (p.y + PHYSICS.PLAYER_H * 0.5 < 595) {
        passedAboveShelf = true;
      }
      if (passedAboveShelf && p.grounded && Math.abs(p.y + PHYSICS.PLAYER_H * 0.5 - 595) < 2) {
        landedOnShelf = true;
        break;
      }
    }

    assert.equal(passedAboveShelf, true, 'Player should jump cleanly through underside of one-way shelf');
    assert.equal(landedOnShelf, true, 'Player should land solidly on top of one-way shelf');
  });

  it('Stage 3 mushroom launch reaches top ledge s3-p3-hi even with jumpHeld=false', () => {
    const level = ACTS[2]; // Stage 3
    const world = createWorldState(2, null, 0);
    // mush-s3-2 is at (3175, 690) directly below s3-p3-hi (x: 3040..3240, y: 495)
    const p = createPlayerEntity('luna', { x: 3175, y: 690 - PHYSICS.PLAYER_H * 0.5 });
    p.vy = 10;

    let bounced = false;
    let landedUpper = false;
    for (let i = 0; i < 110; i++) {
      const ev = stepPlayerPhysics(p, NO_INPUT, level, world, null, 1 / 60, i / 60);
      if (ev.bouncedMushroomId === 'mush-s3-2') bounced = true;
      if (bounced && p.grounded && Math.abs(p.y + PHYSICS.PLAYER_H * 0.5 - 495) < 2) {
        landedUpper = true;
        break;
      }
    }

    assert.equal(bounced, true, 'Player should bounce on mush-s3-2');
    assert.equal(landedUpper, true, 'Player should clear s3-p3-hi (y=495) and land on top without holding jump');
  });

  it('rides vertical moving platforms smoothly without falling through one-way surfaces', () => {
    const level = ACTS[5]; // Stage 6 (Crystal Falls Cavern) has mp-2 vertical lift
    const world = createWorldState(5, null, 0);
    const mp = level.movingPlatforms.find((m) => m.id === 'mp-2');
    const t0 = 0;
    const pos0 = evaluateMovingPlatform(mp, t0);
    const p = createPlayerEntity('sola', { x: pos0.x + pos0.w * 0.5, y: pos0.y - PHYSICS.PLAYER_H * 0.5 });
    p.grounded = true;
    p.ridingPlatformId = mp.id;
    p.prevPlatformPos = { x: pos0.x, y: pos0.y };

    for (let i = 1; i <= 60; i++) {
      const t = i / 60;
      stepPlayerPhysics(p, NO_INPUT, level, world, null, 1 / 60, t);
      const pos = evaluateMovingPlatform(mp, t);
      assert.equal(p.grounded, true, `Frame ${i}: player should stay grounded on moving lift`);
      assert.ok(Math.abs(p.y + PHYSICS.PLAYER_H * 0.5 - pos.y) < 3, `Frame ${i}: player feet should track lift Y`);
    }
  });

  it('Stage 5, 10, 15, and 20 mushrooms launch directly onto all upper boss platforms', () => {
    const cases = [
      { actIndex: 4, mushId: 'mush-s5-1', targetY: 490 },
      { actIndex: 4, mushId: 'mush-s5-2', targetY: 490 },
      { actIndex: 4, mushId: 'mush-s5-3', targetY: 590 },
      { actIndex: 9, mushId: 'mush-5', targetY: 490 },
      { actIndex: 9, mushId: 'mush-6', targetY: 490 },
      { actIndex: 9, mushId: 'mush-7', targetY: 590 },
      { actIndex: 14, mushId: 'mush-s15-1', targetY: 490 },
      { actIndex: 14, mushId: 'mush-s15-2', targetY: 490 },
      { actIndex: 14, mushId: 'mush-s15-3', targetY: 590 },
      { actIndex: 19, mushId: 'mush-s20-1', targetY: 490 },
      { actIndex: 19, mushId: 'mush-s20-2', targetY: 490 },
      { actIndex: 19, mushId: 'mush-s20-3', targetY: 590 },
    ];

    for (const c of cases) {
      const level = ACTS[c.actIndex];
      const world = createWorldState(c.actIndex, null, 0);
      const m = level.mushrooms.find((x) => x.id === c.mushId);
      assert.ok(m, `Missing mushroom ${c.mushId}`);

      const p = createPlayerEntity('sola', { x: m.x, y: m.y - PHYSICS.PLAYER_H * 0.5 });
      p.vy = 10;

      let bounced = false;
      let landed = false;
      for (let i = 0; i < 165; i++) {
        const ev = stepPlayerPhysics(p, NO_INPUT, level, world, null, 1 / 60, i / 60);
        if (ev.bouncedMushroomId === c.mushId) bounced = true;
        if (bounced && p.grounded && Math.abs(p.y + PHYSICS.PLAYER_H * 0.5 - c.targetY) < 2) {
          landed = true;
          break;
        }
      }
      assert.equal(bounced, true, `${c.mushId} should bounce player`);
      assert.equal(landed, true, `${c.mushId} should land player cleanly on target platform y=${c.targetY}`);
    }
  });

  it('Stage 5 player can jump from floor -> 2nd tier (single jump) -> 3rd tier (double jump)', () => {
    const level = ACTS[4]; // Stage 5
    const world = createWorldState(4, null, 0);

    // 1. Floor (y=780) -> s5-left-low (y=660) with single jump
    const p1 = createPlayerEntity('sola', { x: 260, y: 780 - PHYSICS.PLAYER_H * 0.5 });
    p1.grounded = true;
    let landedTier2 = false;
    for (let i = 0; i < 90; i++) {
      stepPlayerPhysics(
        p1,
        { ...NO_INPUT, jumpPressed: i === 0, jumpHeld: i < 30 },
        level,
        world,
        null,
        1 / 60,
        i / 60
      );
      if (i > 5 && p1.grounded && Math.abs(p1.y + PHYSICS.PLAYER_H * 0.5 - 660) < 2) {
        landedTier2 = true;
        break;
      }
    }
    assert.equal(landedTier2, true, 'Single jump from floor should reach Stage 5 tier-2 platform');

    // 2. s5-left-low (y=660, x=390) -> s5-left-high (y=490, x=370..600) with double jump
    const p2 = createPlayerEntity('sola', { x: 390, y: 660 - PHYSICS.PLAYER_H * 0.5 });
    p2.grounded = true;
    let landedTier3 = false;
    for (let i = 0; i < 110; i++) {
      const jumpPressed = i === 0 || i === 18;
      stepPlayerPhysics(
        p2,
        { ...NO_INPUT, moveX: i < 40 ? 0.4 : 0, jumpPressed, jumpHeld: i < 48 },
        level,
        world,
        null,
        1 / 60,
        i / 60
      );
      if (i > 18 && p2.grounded && Math.abs(p2.y + PHYSICS.PLAYER_H * 0.5 - 490) < 2) {
        landedTier3 = true;
        break;
      }
    }
    assert.equal(landedTier3, true, 'Double jump from tier-2 should reach Stage 5 tier-3 boss platform');
  });

  it('every mushroom across all 20 stages lands cleanly on an elevated platform above it', () => {
    for (let actIndex = 0; actIndex < ACTS.length; actIndex++) {
      const level = ACTS[actIndex];
      const world = createWorldState(actIndex, null, 0);
      for (const m of level.mushrooms || []) {
        const p = createPlayerEntity('luna', { x: m.x, y: m.y - PHYSICS.PLAYER_H * 0.5 });
        p.vy = 10;

        let bounced = false;
        let minY = p.y;
        let landedHigher = false;
        for (let i = 0; i < 140; i++) {
          const ev = stepPlayerPhysics(p, NO_INPUT, level, world, null, 1 / 60, i / 60);
          if (ev.bouncedMushroomId === m.id) bounced = true;
          if (p.y < minY) minY = p.y;
          const feetY = p.y + PHYSICS.PLAYER_H * 0.5;
          if (bounced && p.grounded && feetY < m.y - 100) {
            landedHigher = true;
            break;
          }
        }
        assert.equal(bounced, true, `Stage ${level.stageNumber} ${m.id} should bounce`);
        assert.ok(minY > 0, `Stage ${level.stageNumber} ${m.id} should not launch player above world ceiling`);
        assert.equal(
          landedHigher,
          true,
          `Stage ${level.stageNumber} ${m.id} should land player onto an upper platform above it`
        );
      }
    }
  });

  it('new mechanics work: Wind Updrafts, Phase Platforms, Teleporters, Low Gravity, and Pulse Beams', () => {
    // 1. Wind Updraft lifts player upward in Stage 11
    const s11 = ACTS[10];
    const w11 = createWorldState(10, null, 0);
    const pw = createPlayerEntity('sola', { x: 690, y: 760 });
    const startY = pw.y;
    for (let i = 0; i < 30; i++) {
      stepPlayerPhysics(pw, NO_INPUT, s11, w11, null, 1 / 60, i / 60);
    }
    assert.ok(pw.y < startY - 80, 'Wind updraft should lift player strongly upward');

    // 2. Phase Platform toggles solid vs intangible in Stage 12
    const s12 = ACTS[11];
    const w12 = createWorldState(11, null, 0);
    const ppSolar = s12.phasePlatforms[0]; // period 4.8 -> active [0..2.4), inactive [2.4..4.8)
    const pSolid = createPlayerEntity('sola', { x: ppSolar.x + 50, y: ppSolar.y - PHYSICS.PLAYER_H * 0.5 - 4 });
    pSolid.vy = 120;
    for (let i = 0; i < 15; i++) stepPlayerPhysics(pSolid, NO_INPUT, s12, w12, null, 1 / 60, 0.5);
    assert.equal(pSolid.grounded, true, 'Solar phase platform should be solid during solar phase');

    const pPass = createPlayerEntity('sola', { x: ppSolar.x + 50, y: ppSolar.y - PHYSICS.PLAYER_H * 0.5 - 4 });
    pPass.vy = 120;
    for (let i = 0; i < 15; i++) stepPlayerPhysics(pPass, NO_INPUT, s12, w12, null, 1 / 60, 3.0);
    assert.equal(pPass.grounded, false, 'Solar phase platform should be intangible during lunar phase');

    // 3. Teleporter warps player from A to B in Stage 14
    const s14 = ACTS[13];
    const w14 = createWorldState(13, null, 0);
    const tp = s14.teleporters[0];
    const pt = createPlayerEntity('luna', { x: tp.ax, y: tp.ay });
    const evTp = stepPlayerPhysics(pt, NO_INPUT, s14, w14, null, 1 / 60, 0);
    assert.ok(evTp.teleported, 'Entering teleporter node A should trigger teleport event');
    assert.ok(Math.abs(pt.x - tp.bx) < 5 && Math.abs(pt.y - tp.by) < 12, 'Player should warp to node B');

    // 4. Low-Gravity Zone in Stage 18 allows significantly higher single jump
    const s18 = ACTS[17];
    const w18 = createWorldState(17, null, 0);
    const pg = createPlayerEntity('sola', { x: 520, y: 790 - PHYSICS.PLAYER_H * 0.5 });
    pg.grounded = true;
    let minY = pg.y;
    for (let i = 0; i < 65; i++) {
      stepPlayerPhysics(pg, { ...NO_INPUT, jumpPressed: i === 0, jumpHeld: i < 45 }, s18, w18, null, 1 / 60, i / 60);
      if (pg.y < minY) minY = pg.y;
    }
    const lowGravJumpHeight = 790 - PHYSICS.PLAYER_H * 0.5 - minY;
    assert.ok(lowGravJumpHeight > 200, `Low-gravity jump (${lowGravJumpHeight.toFixed(1)}px) should exceed 200px`);
  });
});
