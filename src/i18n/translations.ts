import type { ActionLogEvent, Locale } from '../types/game';

export interface TranslationDictionary {
  app: {
    title: string;
    subtitle: string;
    rulesBtn: string;
    backToGameBtn: string;
    undo: string;
    reset: string;
    resetConfirmTitle: string;
    resetConfirmMessage: string;
    cancel: string;
    confirmReset: string;
    madeWithPrefix: string;
    madeWithBy: string;
    githubLabel: string;
  };
  setup: {
    heading: string;
    subheading: string;
    playersTitle: string;
    playersCount: (count: number) => string;
    pasteLabel: string;
    pastePlaceholder: string;
    addPlayersBtn: string;
    shuffleBtn: string;
    shuffledFeedback: string;
    shuffleModalTitle: string;
    shuffleRolling: string;
    shuffleNextSpotlight: (order: number) => string;
    shuffleCompleteTitle: string;
    shuffleSkipBtn: string;
    shuffleAgainBtn: string;
    shuffleDoneBtn: string;
    shuffleProgress: (revealed: number, total: number) => string;
    clearAllBtn: string;
    emptyPlayersHint: string;
    dragReorderHint: string;
    moveUpAria: (name: string) => string;
    moveDownAria: (name: string) => string;
    removePlayerAria: (name: string) => string;
    rulesTitle: string;
    maxStealsLabel: string;
    maxStealsDesc: string;
    finalTurnLabel: string;
    finalTurnDesc: string;
    startGameBtn: string;
    minPlayersError: string;
  };
  game: {
    currentTurnPrefix: string;
    turnBadge: (current: number, total: number) => string;
    justStolenBadge: string;
    finalTurnBadge: string;
    finalTurnBannerTitle: (playerName: string) => string;
    finalTurnBannerDesc: string;
    keepGiftBtn: string;
    openNewGiftBtn: string;
    giftsOpenedCounter: (opened: number, total: number) => string;
    emptyGiftsTitle: string;
    emptyGiftsDesc: string;
    ownerLabel: string;
    stealCountLabel: (count: number, max: number) => string;
    stealBtn: string;
    swapBtn: string;
    lockedBadge: (count: number, max: number) => string;
    noStealBackBadge: string;
    yourGiftBadge: string;
    openedByLabel: (name: string) => string;
    queueTitle: string;
    queuePlayingTag: string;
    queueDoneTag: string;
    queueWaitingTag: string;
    queueNoGift: string;
    modalOpenTitle: string;
    modalOpenSubtitle: (playerName: string) => string;
    modalGiftPlaceholder: string;
    modalSubmitBtn: string;
    modalGiftRequiredError: string;
    latestActionLabel: string;
  };
  summary: {
    heading: string;
    subheading: string;
    copyBtn: string;
    copiedFeedback: string;
    playAgainBtn: string;
    statTotalPlayers: string;
    statTotalSteals: string;
    statMostStolen: string;
    statLockedGifts: string;
    statNoSteals: string;
    statStealTimes: (count: number) => string;
    tableOrder: string;
    tablePlayer: string;
    tableFinalGift: string;
    tableSteals: string;
    tableStatus: string;
    statusLocked: string;
    statusUnlocked: string;
    clipboardHeader: string;
    clipboardStatsLine: (players: number, steals: number) => string;
    clipboardMostStolenLine: (giftName: string, count: number) => string;
    clipboardRow: (
      order: number,
      playerName: string,
      giftName: string,
    ) => string;
  };
  rules: {
    heading: string;
    subheading: string;
    backBtn: string;
    houseRulesBadge: string;
    maxStealsPill: (max: number) => string;
    finalTurnOnPill: string;
    finalTurnOffPill: string;
    stepsTitle: string;
    walkthroughTitle: string;
    walkthroughSubtitle: string;
    walkthrough: {
      stepLabel: (num: number) => string;
      s1Title: string;
      s1Desc: string;
      s2Title: string;
      s2Desc: string;
      s3Title: string;
      s3Desc: string;
      s4Title: string;
      s4Desc: string;
      s5Title: string;
      s5DescFinalOn: string;
      s5DescFinalOff: string;
    };
    steps: {
      openOrStealTitle: string;
      openOrStealDesc: string;
      stealChainTitle: string;
      stealChainDesc: string;
      noStealBackTitle: string;
      noStealBackDesc: string;
      lockRuleTitle: (max: number) => string;
      lockRuleDesc: (max: number) => string;
    };
    finalTurnTitle: string;
    finalTurnEnabledDesc: string;
    finalTurnDisabledDesc: string;
    statusEnabled: string;
    statusDisabled: string;
    quickTipsTitle: string;
    tip1: string;
    tip2: string;
    tip3: string;
  };
  actionLog: (event: ActionLogEvent | null) => string;
}

export const translations: Record<Locale, TranslationDictionary> = {
  th: {
    app: {
      title: 'White Elephant',
      subtitle: 'จับฉลากขโมยของขวัญ',
      rulesBtn: 'กติกา',
      backToGameBtn: 'กลับไปหน้าเกม',
      undo: 'ย้อนกลับ',
      reset: 'เริ่มใหม่',
      resetConfirmTitle: 'ยืนยันการเริ่มเกมใหม่?',
      resetConfirmMessage: 'ข้อมูลผู้เล่นและของขวัญทั้งหมดในรอบนี้จะถูกล้างและกลับไปหน้าตั้งค่า',
      cancel: 'ยกเลิก',
      confirmReset: 'ล้างข้อมูลและเริ่มใหม่',
      madeWithPrefix: 'สร้างด้วย',
      madeWithBy: 'โดย',
      githubLabel: 'GitHub',
    },
    setup: {
      heading: 'เตรียมพร้อมก่อนเริ่มเกม',
      subheading: 'เพิ่มรายชื่อผู้เล่น สุ่มลำดับคิว และตั้งค่ากติกาให้พร้อมฉายขึ้นจอใหญ่',
      playersTitle: 'รายชื่อผู้เล่น',
      playersCount: (count) => `${count} คน`,
      pasteLabel: 'พิมพ์หรือวางรายชื่อ (1 ชื่อต่อ 1 บรรทัด)',
      pastePlaceholder: 'เช่น\nต้น\nเมย์\nบอส\nแพรว',
      addPlayersBtn: 'เพิ่มรายชื่อ',
      shuffleBtn: 'สุ่มลำดับคิว',
      shuffledFeedback: 'สุ่มลำดับคิวเรียบร้อย!',
      shuffleModalTitle: 'สุ่มลำดับคิวผู้เล่น!',
      shuffleRolling: 'กำลังเขย่ากล่องสุ่ม...',
      shuffleNextSpotlight: (order) => `คิวที่ #${order} ได้แก่...`,
      shuffleCompleteTitle: 'สุ่มลำดับคิวครบทุกคนแล้ว!',
      shuffleSkipBtn: 'เปิดทั้งหมดทันที',
      shuffleAgainBtn: 'สุ่มอีกครั้ง',
      shuffleDoneBtn: 'ใช้ลำดับนี้',
      shuffleProgress: (revealed, total) => `เปิดเผยแล้ว ${revealed}/${total} คน`,
      clearAllBtn: 'ล้างรายชื่อทั้งหมด',
      emptyPlayersHint: 'ยังไม่มีรายชื่อผู้เล่น กรุณาเพิ่มอย่างน้อย 2 คนเพื่อเริ่มเกม',
      dragReorderHint: 'ลากการ์ดเพื่อจัดลำดับคิวด้วยตัวเองได้',
      moveUpAria: (name) => `เลื่อน ${name} ขึ้น`,
      moveDownAria: (name) => `เลื่อน ${name} ลง`,
      removePlayerAria: (name) => `ลบ ${name}`,
      rulesTitle: 'ตั้งค่ากติกา',
      maxStealsLabel: 'จำนวนครั้งที่ขโมยได้สูงสุดต่อชิ้น',
      maxStealsDesc: 'เมื่อของขวัญถูกขโมยครบตามจำนวนนี้ จะถูกล็อกถาวรและห้ามขโมยอีก',
      finalTurnLabel: 'ให้สิทธิ์ผู้เล่นคิวที่ 1 สลับของรอบสุดท้าย',
      finalTurnDesc:
        'หลังเปิดกล่องครบทุกคน ผู้เล่นคิวที่ 1 เลือกเก็บของเดิมหรือสลับกับชิ้นที่ยังไม่ล็อกได้ 1 ครั้ง',
      startGameBtn: 'เริ่มเกมจับฉลาก!',
      minPlayersError: 'กรุณาเพิ่มผู้เล่นอย่างน้อย 2 คนก่อนเริ่มเกม',
    },
    game: {
      currentTurnPrefix: 'ตาของ:',
      turnBadge: (current, total) => `คิวที่ ${current}/${total}`,
      justStolenBadge: '🔥 เพิ่งโดนขโมย! เลือกใหม่ทันที',
      finalTurnBadge: '👑 รอบสุดท้ายของคิวที่ 1',
      finalTurnBannerTitle: (playerName) =>
        `รอบสุดท้าย! ${playerName} เลือกได้ 1 อย่าง`,
      finalTurnBannerDesc:
        'จะเก็บของขวัญชิ้นปัจจุบันเพื่อจบเกม หรือกดสลับกับของขวัญชิ้นที่ยังไม่ถูกล็อกก็ได้',
      keepGiftBtn: 'เก็บของเดิม (จบเกม)',
      openNewGiftBtn: 'เปิดกล่องใหม่',
      giftsOpenedCounter: (opened, total) => `เปิดแล้ว ${opened}/${total} กล่อง`,
      emptyGiftsTitle: 'ยังไม่มีของขวัญที่เปิดบนโต๊ะ',
      emptyGiftsDesc: 'กดปุ่ม "+ เปิดกล่องใหม่" ด้านบนเพื่อเริ่มเปิดของขวัญชิ้นแรก!',
      ownerLabel: 'เจ้าของตอนนี้',
      stealCountLabel: (count, max) => `ถูกขโมย ${count}/${max}`,
      stealBtn: 'ขโมยชิ้นนี้',
      swapBtn: 'สลับของชิ้นนี้',
      lockedBadge: (count, max) => `🔒 ล็อกแล้ว (${count}/${max})`,
      noStealBackBadge: '🚫 ห้ามขโมยคืน',
      yourGiftBadge: 'ของของคุณ',
      openedByLabel: (name) => `เปิดโดย ${name}`,
      queueTitle: 'ลำดับคิวผู้เล่น',
      queuePlayingTag: 'กำลังเลือก',
      queueDoneTag: 'เปิดแล้ว',
      queueWaitingTag: 'รอคิว',
      queueNoGift: 'ยังไม่มีของขวัญ',
      modalOpenTitle: 'เปิดกล่องของขวัญใหม่',
      modalOpenSubtitle: (playerName) => `ผู้เปิดกล่อง: ${playerName}`,
      modalGiftPlaceholder: 'พิมพ์ชื่อของขวัญ (เช่น ลำโพงบลูทูธ, แก้วเยติ...)',
      modalSubmitBtn: 'ยืนยันเปิดกล่อง',
      modalGiftRequiredError: 'กรุณาระบุชื่อของขวัญก่อนกดยืนยัน',
      latestActionLabel: 'เหตุการณ์ล่าสุด',
    },
    summary: {
      heading: 'จบเกมแล้ว! สรุปผลของขวัญทั้งหมด',
      subheading: 'ยินดีด้วยกับทุกคน หวังว่าจะถูกใจของขวัญที่ได้กลับบ้านนะ!',
      copyBtn: 'คัดลอกผลสรุป',
      copiedFeedback: 'คัดลอกลงคลิปบอร์ดแล้ว!',
      playAgainBtn: 'เล่นรอบใหม่',
      statTotalPlayers: 'ผู้เล่นทั้งหมด',
      statTotalSteals: 'จำนวนการขโมยรวม',
      statMostStolen: 'ของขวัญสุดฮอต',
      statLockedGifts: 'ของขวัญที่ถูกล็อก',
      statNoSteals: 'ยังไม่มีการขโมย',
      statStealTimes: (count) => `${count} ครั้ง`,
      tableOrder: 'คิว',
      tablePlayer: 'ผู้เล่น',
      tableFinalGift: 'ของขวัญที่ได้',
      tableSteals: 'ถูกขโมย',
      tableStatus: 'สถานะ',
      statusLocked: '🔒 ล็อกแล้ว',
      statusUnlocked: 'ปกติ',
      clipboardHeader: '🎁 สรุปผลเกมจับฉลาก White Elephant 🎁',
      clipboardStatsLine: (players, steals) =>
        `👥 ผู้เล่น: ${players} คน | 🔥 ขโมยรวม: ${steals} ครั้ง`,
      clipboardMostStolenLine: (giftName, count) =>
        `🏆 ของขวัญสุดฮอต: ${giftName} (ถูกขโมย ${count} ครั้ง)`,
      clipboardRow: (order, playerName, giftName) =>
        `${order}. ${playerName} ➔ ${giftName}`,
    },
    rules: {
      heading: 'กติกาการเล่น White Elephant',
      subheading: 'อธิบายสั้นๆ เข้าใจง่าย พร้อมขึ้นจอให้ทุกคนดูก่อนเริ่มจับฉลาก!',
      backBtn: 'กลับไปหน้าเกม',
      houseRulesBadge: 'กติกาของรอบนี้',
      maxStealsPill: (max) => `🔒 ล็อกเมื่อถูกขโมยครบ ${max} ครั้ง`,
      finalTurnOnPill: '👑 รอบสุดท้ายคิวที่ 1: เปิดใช้งาน',
      finalTurnOffPill: '👑 รอบสุดท้ายคิวที่ 1: ปิดใช้งาน',
      stepsTitle: '4 กฎเหล็กที่ต้องรู้',
      walkthroughTitle: 'วิธีเล่นแบบทีละขั้นตอน (Step by Step)',
      walkthroughSubtitle: 'ลำดับการเล่นตั้งแต่ต้นจนจบเกม เข้าใจได้ใน 1 นาที',
      walkthrough: {
        stepLabel: (num) => `ขั้นที่ ${num}`,
        s1Title: 'สุ่มลำดับคิวผู้เล่น (#1 ถึง #N)',
        s1Desc: 'ทุกคนจะได้หมายเลขคิวของตัวเอง จากนั้นวางของขวัญที่ห่อแล้วทั้งหมดไว้ตรงกลาง',
        s2Title: 'ผู้เล่นคิวที่ 1 เปิดของขวัญชิ้นแรก',
        s2Desc: 'คิวที่ 1 เลือกหยิบของขวัญ 1 กล่อง แกะให้ทุกคนเห็นชัดๆ แล้วถือไว้ก่อน',
        s3Title: 'คิวถัดไปเลือก: เปิดกล่องใหม่ หรือ ขโมย!',
        s3Desc:
          'ตั้งแต่คิวที่ 2 เป็นต้นไป เลือกได้ว่าจะหยิบกล่องใหม่มาแกะ หรือจะ "ขโมย" ของที่แกะแล้วจากคนก่อนหน้า',
        s4Title: 'ถ้าโดนขโมย ให้เลือกใหม่ทันที',
        s4Desc:
          'คนที่โดนขโมยจะเลือกเปิดกล่องใหม่หรือไปขโมยของคนอื่นต่อทันที (ห้ามขโมยชิ้นเดิมคืน) เมื่อมีคนเปิดกล่องใหม่ คิวจึงจะเลื่อนไปหมายเลขถัดไป',
        s5Title: 'เปิดครบทุกกล่อง & จบเกม!',
        s5DescFinalOn:
          'เมื่อแกะกล่องสุดท้ายแล้ว คิวที่ 1 จะได้สิทธิ์รอบสุดท้าย เลือกเก็บของเดิมหรือสลับกับของที่ยังไม่ล็อก 1 ครั้ง แล้วจบเกมทันที!',
        s5DescFinalOff:
          'เมื่อแกะของขวัญกล่องสุดท้ายครบทุกคน เกมจะจบลงทันที ทุกคนรับของขวัญที่ถืออยู่กลับบ้านได้เลย!',
      },
      steps: {
        openOrStealTitle: '1. เปิดกล่องใหม่ หรือ ขโมยของคนอื่น',
        openOrStealDesc:
          'เมื่อถึงคิวของคุณ สามารถเลือกเปิดของขวัญกล่องใหม่จากกองกลาง หรือเลือก "ขโมย" ของขวัญที่เปิดแล้วจากผู้เล่นคนอื่นได้ 1 ชิ้น',
        stealChainTitle: '2. โดนขโมย = เลือกใหม่ทันที',
        stealChainDesc:
          'หากของขวัญของคุณถูกขโมย คุณจะได้สิทธิ์เลือกใหม่ทันที (จะไปเปิดกล่องใหม่ หรือจะไปขโมยของคนอื่นต่อก็ได้!) ลำดับคิวหลักจะยังไม่ขยับจนกว่าจะมีคนเปิดกล่องใหม่',
        noStealBackTitle: '3. ห้ามขโมยคืนทันที (No Steal-Back)',
        noStealBackDesc:
          'ผู้ที่เพิ่งโดนขโมย ห้ามขโมยของขวัญชิ้นเดิมกลับคืนทันทีในจังหวะนั้น ต้องไปเลือกชิ้นอื่นหรือเปิดกล่องใหม่แทน',
        lockRuleTitle: (max) => `4. ขโมยครบ ${max} ครั้ง = ล็อกถาวร!`,
        lockRuleDesc: (max) =>
          `ของขวัญแต่ละชิ้นถูกขโมยได้สูงสุด ${max} ครั้ง เมื่อครบแล้วจะขึ้นสถานะ "ล็อกแล้ว" และตกเป็นของเจ้าของคนล่าสุดทันที ห้ามใครขโมยอีก`,
      },
      finalTurnTitle: 'สิทธิ์พิเศษ: รอบสุดท้ายของผู้เล่นคิวที่ 1',
      finalTurnEnabledDesc:
        'เมื่อทุกคนเปิดของขวัญครบหมดแล้ว ผู้เล่นคิวที่ 1 (ซึ่งตอนแรกไม่มีสิทธิ์ขโมยใคร) จะได้สิทธิ์เลือกว่าจะ "เก็บของขวัญเดิมไว้" หรือ "สลับกับของขวัญชิ้นไหนก็ได้ที่ยังไม่ถูกล็อก" 1 ครั้ง แล้วจบเกมทันที!',
      finalTurnDisabledDesc:
        'รอบนี้ปิดใช้งานกฎรอบสุดท้าย เกมจะจบลงทันทีหลังจากเปิดของขวัญกล่องสุดท้ายเรียบร้อยแล้ว',
      statusEnabled: 'เปิดใช้งาน',
      statusDisabled: 'ปิดใช้งาน',
      quickTipsTitle: 'ทิปส์ความสนุกสำหรับปาร์ตี้',
      tip1: 'เปิดของขวัญแล้วชูให้ทุกคนในห้องเห็นชัดๆ จะได้เรียกเสียงฮา (และล่อเป้าให้โดนขโมย!)',
      tip2: 'ของขวัญชิ้นไหนใกล้ครบโควต้าขโมย รีบตัดสินใจก่อนจะถูกล็อกถาวร',
      tip3: 'หาก MC กดผิดพลาด สามารถกดปุ่ม "ย้อนกลับ (Undo)" ด้านบนได้ทุกเมื่อ',
    },
    actionLog: (event) => {
      if (!event) return '';
      switch (event.type) {
        case 'GAME_START':
          return '🎉 เริ่มเกมแล้ว! เชิญผู้เล่นคิวที่ 1 เปิดของขวัญชิ้นแรก';
        case 'OPEN':
          return `🎁 ${event.actorName ?? ''} เปิดกล่องใหม่ได้ "${event.giftName ?? ''}"`;
        case 'STEAL':
          return `🔥 ${event.actorName ?? ''} ขโมย "${event.giftName ?? ''}" จาก ${event.victimName ?? ''}!`;
        case 'FINAL_SWAP':
          return `👑 ${event.actorName ?? ''} ใช้สิทธิ์รอบสุดท้ายสลับเอา "${event.giftName ?? ''}" จาก ${event.victimName ?? ''}!`;
        case 'KEEP':
          return `✅ ${event.actorName ?? ''} เลือกเก็บของขวัญเดิม จบเกมเรียบร้อย!`;
      }
    },
  },
  en: {
    app: {
      title: 'White Elephant',
      subtitle: 'Gift Exchange Host',
      rulesBtn: 'Rules',
      backToGameBtn: 'Back to Game',
      undo: 'Undo',
      reset: 'Reset',
      resetConfirmTitle: 'Reset the game?',
      resetConfirmMessage:
        'All current players and opened gifts will be cleared and you will return to the setup screen.',
      cancel: 'Cancel',
      confirmReset: 'Reset Game',
      madeWithPrefix: 'Made with',
      madeWithBy: 'by',
      githubLabel: 'GitHub',
    },
    setup: {
      heading: 'Party Setup',
      subheading:
        'Add your players, shuffle the turn order, and configure the house rules for the big screen.',
      playersTitle: 'Players',
      playersCount: (count) => `${count} ${count === 1 ? 'player' : 'players'}`,
      pasteLabel: 'Type or paste player names (one per line)',
      pastePlaceholder: 'e.g.\nAlice\nBob\nCharlie\nDiana',
      addPlayersBtn: 'Add Players',
      shuffleBtn: 'Shuffle Order',
      shuffledFeedback: 'Turn order shuffled!',
      shuffleModalTitle: 'Shuffling Turn Order!',
      shuffleRolling: 'Shaking the hat...',
      shuffleNextSpotlight: (order) => `Turn #${order} goes to...`,
      shuffleCompleteTitle: 'All Turns Revealed!',
      shuffleSkipBtn: 'Reveal All Now',
      shuffleAgainBtn: 'Shuffle Again',
      shuffleDoneBtn: 'Use This Order',
      shuffleProgress: (revealed, total) => `Revealed ${revealed}/${total}`,
      clearAllBtn: 'Clear All',
      emptyPlayersHint:
        'No players yet. Add at least 2 players to start the game.',
      dragReorderHint: 'Drag players to manually reorder the queue',
      moveUpAria: (name) => `Move ${name} up`,
      moveDownAria: (name) => `Move ${name} down`,
      removePlayerAria: (name) => `Remove ${name}`,
      rulesTitle: 'House Rules',
      maxStealsLabel: 'Max Steals per Gift',
      maxStealsDesc:
        'Once a gift reaches this steal limit, it is permanently locked and cannot be stolen again.',
      finalTurnLabel: 'Player #1 Final Turn',
      finalTurnDesc:
        'After all gifts are opened, Player #1 may keep their gift or swap with any unlocked gift once.',
      startGameBtn: 'Start Gift Exchange!',
      minPlayersError: 'Please add at least 2 players before starting.',
    },
    game: {
      currentTurnPrefix: 'Current Turn:',
      turnBadge: (current, total) => `Turn ${current}/${total}`,
      justStolenBadge: '🔥 Just Stolen! Pick Now',
      finalTurnBadge: '👑 Player #1 Final Turn',
      finalTurnBannerTitle: (playerName) =>
        `Final Turn! ${playerName}, make your choice`,
      finalTurnBannerDesc:
        'Keep your current gift to finish the game, or swap with any unlocked gift below.',
      keepGiftBtn: 'Keep Gift (End Game)',
      openNewGiftBtn: 'Open New Gift',
      giftsOpenedCounter: (opened, total) => `${opened}/${total} Gifts Opened`,
      emptyGiftsTitle: 'No gifts opened yet',
      emptyGiftsDesc:
        'Click "+ Open New Gift" above to unwrap the very first present!',
      ownerLabel: 'Current Owner',
      stealCountLabel: (count, max) => `Stolen ${count}/${max}`,
      stealBtn: 'Steal Gift',
      swapBtn: 'Swap This Gift',
      lockedBadge: (count, max) => `🔒 Locked (${count}/${max})`,
      noStealBackBadge: '🚫 No Steal-Back',
      yourGiftBadge: 'Your Gift',
      openedByLabel: (name) => `Opened by ${name}`,
      queueTitle: 'Turn Order',
      queuePlayingTag: 'Active',
      queueDoneTag: 'Played',
      queueWaitingTag: 'Up Next',
      queueNoGift: 'No gift yet',
      modalOpenTitle: 'Open a New Gift',
      modalOpenSubtitle: (playerName) => `Unwrapping: ${playerName}`,
      modalGiftPlaceholder:
        'Enter gift name (e.g. Bluetooth Speaker, Yeti Mug...)',
      modalSubmitBtn: 'Confirm Gift',
      modalGiftRequiredError: 'Please enter a gift name before submitting.',
      latestActionLabel: 'Latest Action',
    },
    summary: {
      heading: 'Game Over! Final Gift Results',
      subheading:
        'Thanks for playing! Here is what everyone is taking home tonight.',
      copyBtn: 'Copy Summary',
      copiedFeedback: 'Copied to clipboard!',
      playAgainBtn: 'New Game',
      statTotalPlayers: 'Total Players',
      statTotalSteals: 'Total Steals',
      statMostStolen: 'Most Stolen Gift',
      statLockedGifts: 'Locked Gifts',
      statNoSteals: 'No steals',
      statStealTimes: (count) => `${count} ${count === 1 ? 'steal' : 'steals'}`,
      tableOrder: '#',
      tablePlayer: 'Player',
      tableFinalGift: 'Final Gift',
      tableSteals: 'Steals',
      tableStatus: 'Status',
      statusLocked: '🔒 Locked',
      statusUnlocked: 'Open',
      clipboardHeader: '🎁 White Elephant Gift Exchange Results 🎁',
      clipboardStatsLine: (players, steals) =>
        `👥 Players: ${players} | 🔥 Total Steals: ${steals}`,
      clipboardMostStolenLine: (giftName, count) =>
        `🏆 Most Stolen: ${giftName} (${count} ${count === 1 ? 'steal' : 'steals'})`,
      clipboardRow: (order, playerName, giftName) =>
        `${order}. ${playerName} ➔ ${giftName}`,
    },
    rules: {
      heading: 'How to Play White Elephant',
      subheading:
        'Quick, projector-friendly rules so everyone knows how the gift exchange works!',
      backBtn: 'Back to Game',
      houseRulesBadge: 'Active House Rules',
      maxStealsPill: (max) =>
        `🔒 Locks after ${max} ${max === 1 ? 'steal' : 'steals'}`,
      finalTurnOnPill: '👑 Player #1 Final Turn: ON',
      finalTurnOffPill: '👑 Player #1 Final Turn: OFF',
      stepsTitle: '4 Core Rules',
      walkthroughTitle: 'How to Play: Step by Step',
      walkthroughSubtitle:
        'Follow the turn-by-turn flow from the first unwrap to the final swap.',
      walkthrough: {
        stepLabel: (num) => `Step ${num}`,
        s1Title: 'Draw Turn Order (#1 to #N)',
        s1Desc:
          'Every player receives a turn number, and all wrapped gifts are placed together in the center.',
        s2Title: 'Player #1 Opens the First Gift',
        s2Desc:
          'Player #1 picks any wrapped gift, unwraps it for everyone to see, and holds onto it.',
        s3Title: 'Next Players: Open New or Steal!',
        s3Desc:
          'Starting with Player #2, each player either unwraps a new gift from the pile or steals an opened gift from another player.',
        s4Title: 'Stolen From? Go Right Away',
        s4Desc:
          'Whoever loses their gift immediately opens a new one or steals a different unlocked gift (no immediate steal-backs). Once a new gift is opened, play moves to the next turn number.',
        s5Title: 'All Gifts Opened & Finale!',
        s5DescFinalOn:
          'After the last gift is unwrapped, Player #1 gets the Final Turn to keep their gift or swap with any unlocked gift once—then the game ends!',
        s5DescFinalOff:
          'Once the final gift is unwrapped, the game ends immediately and everyone keeps the gift they are holding!',
      },
      steps: {
        openOrStealTitle: '1. Open a New Gift or Steal',
        openOrStealDesc:
          'On your turn, either unwrap a brand-new gift from the pile OR steal an already-opened gift from another player.',
        stealChainTitle: '2. Stolen From? Pick Immediately',
        stealChainDesc:
          'If someone steals your gift, you go right away—open a new gift or steal a different one! The main turn order pauses until someone opens a new gift.',
        noStealBackTitle: '3. No Immediate Steal-Backs',
        noStealBackDesc:
          'You cannot immediately steal back the exact gift that was just taken from you. Pick another gift or unwrap a new one.',
        lockRuleTitle: (max) =>
          `4. Locked After ${max} ${max === 1 ? 'Steal' : 'Steals'}`,
        lockRuleDesc: (max) =>
          `Each gift can be stolen up to ${max} ${max === 1 ? 'time' : 'times'}. Once it hits the limit, it is permanently locked and safe with its current owner!`,
      },
      finalTurnTitle: 'Bonus Rule: Player #1 Final Turn',
      finalTurnEnabledDesc:
        'After every gift has been opened, Player #1 (who had nobody to steal from at the start) gets one final choice: keep their current gift or swap with any unlocked gift to end the game!',
      finalTurnDisabledDesc:
        'The Final Turn rule is currently turned off. The game ends immediately once the last gift is opened.',
      statusEnabled: 'Enabled',
      statusDisabled: 'Disabled',
      quickTipsTitle: 'Party Tips',
      tip1: 'Hold up your unwrapped gift so the whole room can see it (and plot their next steal!).',
      tip2: 'Watch the steal counter—grab your favorite gift before it gets permanently locked.',
      tip3: 'Made a misclick? The host can hit Undo in the top bar at any time.',
    },
    actionLog: (event) => {
      if (!event) return '';
      switch (event.type) {
        case 'GAME_START':
          return '🎉 Game started! Player #1, open the first gift.';
        case 'OPEN':
          return `🎁 ${event.actorName ?? ''} opened "${event.giftName ?? ''}"`;
        case 'STEAL':
          return `🔥 ${event.actorName ?? ''} stole "${event.giftName ?? ''}" from ${event.victimName ?? ''}!`;
        case 'FINAL_SWAP':
          return `👑 ${event.actorName ?? ''} swapped for "${event.giftName ?? ''}" from ${event.victimName ?? ''} on the Final Turn!`;
        case 'KEEP':
          return `✅ ${event.actorName ?? ''} kept their gift. Game complete!`;
      }
    },
  },
};
