const { deployContract, verifyContract } = require("../shared/helpers")
const { chainInfo } = require('../networks/chain')
const { getNetwork, getDeployFilteredInfo } = require('../shared/syncParams')

async function deployGMX() {
  const network = getNetwork()
  await deployContract("GMX", [chainInfo[network].gmx.name, chainInfo[network].gmx.symbol])
  // await verifyContract("GMX", getDeployFilteredInfo("GMX").imple, "contracts/gmx/GMX.sol:GMX", [chainInfo[network].gmx.name, chainInfo[network].gmx.symbol])
}

module.exports = deployGMX
