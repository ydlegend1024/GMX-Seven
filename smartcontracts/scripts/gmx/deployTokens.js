const { deployContract, verifyContract } = require("../shared/helpers")
const { chainInfo } = require('../networks/chain')
const { getNetwork, getDeployFilteredInfo } = require('../shared/syncParams')

async function deployTokens() {
  const network = getNetwork()
  // deploy this manually for verification. ##################################################
  // ################################################## await deployContract("EsGMX", [chainInfo[network].esgmx.name, chainInfo[network].esgmx.symbol], undefined, undefined, "EsGMX")
  await deployContract("EsGMX", [chainInfo[network].esgmx.name, chainInfo[network].esgmx.symbol], undefined, undefined, "EsGMX")
  await deployContract("MintableBaseToken", [chainInfo[network].esgmxiou.name, chainInfo[network].esgmxiou.symbol, 0], undefined, undefined, "EsGMXIOU")

  // await verifyContract("EsGMX", getDeployFilteredInfo("EsGMX").imple, "contracts/gmx/EsGMX.sol:EsGMX", [chainInfo[network].esgmx.name, chainInfo[network].esgmx.symbol])
}

module.exports = deployTokens
