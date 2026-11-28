window.DigiBridge = {
  reward(coins = 1, fun = 3, xp = 5) {
    const amount = Math.max(0, Math.floor(Number(coins) || 0));
    if (amount <= 0) return;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({
        type: "COIN_REWARD",
        coins: amount,
        fun: fun,
        xp: xp
      }, "*");
    }
  }
};

window.PetBridge = window.PetBridge || {
  addCoins(coins = 1, fun = 3, xp = 5) {
    window.DigiBridge.reward(coins, fun, xp);
  }
};