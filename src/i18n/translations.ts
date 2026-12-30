import type { ActionLogEvent, Locale } from '../types/game';

export interface TranslationDictionary {
  app: {
    title: string;
    subtitle: string;
    undo: string;
    reset: string;
    resetConfirmTitle: string;
    resetConfirmMessage: string;
    cancel: string;
    confirmReset: string;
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
    clipboardRow: (order: number, playerName: string, giftName: string) => string;
  };
  actionLog: (event: ActionLogEvent | null) => string;
}

export const translations: Record<Locale, TranslationDictionary> = {
  th: {
    app: {
      title: 'White Elephant',
      subtitle: 'จับฉลากขโมยของขวัญ',
      undo: 'ย้อนกลับ',
      reset: 'เริ่มใหม่',
      resetConfirmTitle: 'ยืนยันการเริ่มเกมใหม่?',
      resetConfirmMessage: 'ข้อมูลผู้เล่นและของขวัญทั้งหมดในรอบนี้จะถูกล้างและกลับไปหน้าตั้งค่า',
      cancel: 'ยกเลิก',
      confirmReset: 'ล้างข้อมูลและเริ่มใหม่',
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
      finalTurnDesc: 'หลังเปิดกล่องครบทุกคน ผู้เล่นคิวที่ 1 เลือกเก็บของเดิมหรือสลับกับชิ้นที่ยังไม่ล็อกได้ 1 ครั้ง',
      startGameBtn: 'เริ่มเกมจับฉลาก!',
      minPlayersError: 'กรุณาเพิ่มผู้เล่นอย่างน้อย 2 คนก่อนเริ่มเกม',
    },
    game: {
      currentTurnPrefix: 'ตาของ:',
      turnBadge: (current, total) => `คิวที่ ${current}/${total}`,
      justStolenBadge: '🔥 เพิ่งโดนขโมย! เลือกใหม่ทันที',
      finalTurnBadge: '👑 รอบสุดท้ายของคิวที่ 1',
      finalTurnBannerTitle: (playerName) => `รอบสุดท้าย! ${playerName} เลือกได้ 1 อย่าง`,
      finalTurnBannerDesc: 'จะเก็บของขวัญชิ้นปัจจุบันเพื่อจบเกม หรือกดสลับกับของขวัญชิ้นที่ยังไม่ถูกล็อกก็ได้',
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
      clipboardStatsLine: (players, steals) => `👥 ผู้เล่น: ${players} คน | 🔥 ขโมยรวม: ${steals} ครั้ง`,
      clipboardMostStolenLine: (giftName, count) => `🏆 ของขวัญสุดฮอต: ${giftName} (ถูกขโมย ${count} ครั้ง)`,
      clipboardRow: (order, playerName, giftName) => `${order}. ${playerName} ➔ ${giftName}`,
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
      undo: 'Undo',
      reset: 'Reset',
      resetConfirmTitle: 'Reset the game?',
      resetConfirmMessage: 'All current players and opened gifts will be cleared and you will return to the setup screen.',
      cancel: 'Cancel',
      confirmReset: 'Reset Game',
    },
    setup: {
      heading: 'Party Setup',
      subheading: 'Add your players, shuffle the turn order, and configure the house rules for the big screen.',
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
      emptyPlayersHint: 'No players yet. Add at least 2 players to start the game.',
      dragReorderHint: 'Drag players to manually reorder the queue',
      moveUpAria: (name) => `Move ${name} up`,
      moveDownAria: (name) => `Move ${name} down`,
      removePlayerAria: (name) => `Remove ${name}`,
      rulesTitle: 'House Rules',
      maxStealsLabel: 'Max Steals per Gift',
      maxStealsDesc: 'Once a gift reaches this steal limit, it is permanently locked and cannot be stolen again.',
      finalTurnLabel: 'Player #1 Final Turn',
      finalTurnDesc: 'After all gifts are opened, Player #1 may keep their gift or swap with any unlocked gift once.',
      startGameBtn: 'Start Gift Exchange!',
      minPlayersError: 'Please add at least 2 players before starting.',
    },
    game: {
      currentTurnPrefix: 'Current Turn:',
      turnBadge: (current, total) => `Turn ${current}/${total}`,
      justStolenBadge: '🔥 Just Stolen! Pick Now',
      finalTurnBadge: '👑 Player #1 Final Turn',
      finalTurnBannerTitle: (playerName) => `Final Turn! ${playerName}, make your choice`,
      finalTurnBannerDesc: 'Keep your current gift to finish the game, or swap with any unlocked gift below.',
      keepGiftBtn: 'Keep Gift (End Game)',
      openNewGiftBtn: 'Open New Gift',
      giftsOpenedCounter: (opened, total) => `${opened}/${total} Gifts Opened`,
      emptyGiftsTitle: 'No gifts opened yet',
      emptyGiftsDesc: 'Click "+ Open New Gift" above to unwrap the very first present!',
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
      modalGiftPlaceholder: 'Enter gift name (e.g. Bluetooth Speaker, Yeti Mug...)',
      modalSubmitBtn: 'Confirm Gift',
      modalGiftRequiredError: 'Please enter a gift name before submitting.',
      latestActionLabel: 'Latest Action',
    },
    summary: {
      heading: 'Game Over! Final Gift Results',
      subheading: 'Thanks for playing! Here is what everyone is taking home tonight.',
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
      clipboardStatsLine: (players, steals) => `👥 Players: ${players} | 🔥 Total Steals: ${steals}`,
      clipboardMostStolenLine: (giftName, count) => `🏆 Most Stolen: ${giftName} (${count} ${count === 1 ? 'steal' : 'steals'})`,
      clipboardRow: (order, playerName, giftName) => `${order}. ${playerName} ➔ ${giftName}`,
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
