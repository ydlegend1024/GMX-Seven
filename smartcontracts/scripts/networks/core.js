const deployTokenManager = require("../access/deployTokenManager");
const deployOrderBook = require("../core/deployOrderBook");
const deployPositionManager = require("../core/deployPositionManager");
const deployPositionRouter = require("../core/deployPositionRouter");
const deployReferralReader = require("../core/deployReferralReader");
const deployReferralStorage = require("../core/deployReferralStorage");
const deployShortsTracker = require("../core/deployShortsTracker");
const deployVault = require("../core/deployVault");
const deployGMX = require("../gmx/deployGMX");
const deployTokens = require("../gmx/deployTokens");
const deployOrderBookReader = require("../peripherals/deployOrderBookReader");
const deployBatchSender = require("../peripherals/deployBatchSender");
const deployPriceFeedTimelock = require("../peripherals/deployPriceFeedTimelock");
const deployReader = require("../peripherals/deployReader");
const deployRewardReader = require("../peripherals/deployRewardReader");
const setMaxGlobalSizes = require("../core/setMaxGlobalSizes");
const deployShortsTrackerTimelock = require("../peripherals/deployShortsTrackerTimelock");
const setTiersReferralStorage = require("../core/setTiersReferralStorage");
const deployTimelock = require("../peripherals/deployTimelock");
const deployVaultReader = require("../peripherals/deployVaultReader");
const deployRewardRouterV2 = require("../staking/deployRewardRouterV2");
const deployPriceFeed = require("../core/deployPriceFeed");
const { getGasUsed, syncDeployInfo } = require("../shared/syncParams");
const deployGlpRewardRouter = require("../staking/deployGlpRewardRouter");
const deployMulticall = require("../core/deployMulticall");
const setDistributorValues = require("../core/setDistributorValues");
const setPriceFeedUpdater = require("../core/setPriceFeedUpdater");
const deploy_core = async () => {
  syncDeployInfo("weth", {
    name: "weth",
    imple: "0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270",
  });
  syncDeployInfo("arb", {
    name: "arb",
    imple: "0xceB07295e07cf9f1CB368B554eA9dc1cC6E06fE4",
  });
  syncDeployInfo("avax", {
    name: "avax",
    imple: "0x2C89bbc92BD86F8075d1DEcc58C7F4E0107f286b",
  });
  syncDeployInfo("ltc", {
    name: "ltc",
    imple: "0x6092c46150f8Edf83ae93E8Aed42AD64c64e541d",
  });
  syncDeployInfo("matic", {
    name: "matic",
    imple: "0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270",
  });
  syncDeployInfo("sol", {
    name: "sol",
    imple: "0x7DfF46370e9eA5f0Bad3C4E29711aD50062EA7A4",
  });
  syncDeployInfo("trx", {
    name: "trx",
    imple: "0xe068195e524d010bacbf8134c8daa2ec12f1f476",
  });
  syncDeployInfo("bnb", {
    name: "bnb",
    imple: "0xA649325Aa7C5093d12D6F98EB4378deAe68CE23F",
  });
  syncDeployInfo("btc", {
    name: "btc",
    imple: "0x2297aEbD383787A160DD0d9F71508148769342E3",
  });
  syncDeployInfo("eth", {
    name: "eth",
    imple: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619",
  });
  syncDeployInfo("dai", {
    name: "dai",
    imple: "0xC5015b9d9161Dca7e18e32f6f25C4aD850731Fd4",
  });
  syncDeployInfo("usdt", {
    name: "usdt",
    imple: "0x1E4a5963aBFD975d8c9021ce480b42188849D41d",
  });
  syncDeployInfo("MultiSigner1", {
    name: "MultiSigner1",
    imple: "0xB3C70a7f88ac8D0F12F21c192dD86Dae5957BCaA",
  });
  syncDeployInfo("MultiSigner2", {
    name: "MultiSigner2",
    imple: "0xB0cD0F92B4471faACAe06136EBD4Ed0D872D8bBE",
  });
  syncDeployInfo("MultiSigner3", {
    name: "MultiSigner3",
    imple: "0xb8Cc9C99A759463b14400cEb86e5adF4BEd72aBE",
  });
  syncDeployInfo("MultiSigner4", {
    name: "MultiSigner4",
    imple: "0x0BFca64DbB82975A3351a48ecf7EDCAB8e575097",
  });
  syncDeployInfo("MultiSigner5", {
    name: "MultiSigner5",
    imple: "0x787a23bE45F98E40065BB538A6a85d47e36E6755",
  });
  syncDeployInfo("MultiSigner6", {
    name: "MultiSigner6",
    imple: "0xfB6061b3eB189e00189F07F138FD04a479825caA",
  });
  await deployMulticall()
  await deployGMX()
  await deployVault()
  await deployVaultReader()
  await deployReader()
  await deployRewardReader()
  await deployTokens()
  await deployRewardRouterV2()
  await deployOrderBook()
  await deployOrderBookReader()
  await deployReferralStorage()
  await setTiersReferralStorage ()
  await deployReferralReader()
  await deployShortsTracker()
  await deployShortsTrackerTimelock()
  await deployTokenManager()
  await deployTimelock()
  await deployPositionRouter()
  await deployPositionManager()
  await setDistributorValues()
  await deployBatchSender()
  await deployPriceFeedTimelock()
  await deployPriceFeed()
  await deployGlpRewardRouter()

  console.log("gas used:", getGasUsed());
};

module.exports = { deploy_core };
