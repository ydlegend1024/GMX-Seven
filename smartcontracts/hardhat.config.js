require("@nomiclabs/hardhat-waffle")
require("@nomiclabs/hardhat-etherscan")
require("hardhat-contract-sizer")
require('@typechain/hardhat')

const {
  CORE_RPC,
  CORE_DEPLOY_KEY,
  CORESCAN_API_KEY,
  SEPOLIA_RPC,
  SEPOLIA_DEPLOY_KEY,
  SEPOLIA_ETHERSCAN_API_KEY,
  HOLESKY_RPC,
  HOLESKY_DEPLOY_KEY,
  HOLESKY_ETHERSCAN_API_KEY,
} = require("./env.json")

task("accounts", "Prints the list of accounts", async () => {
  const accounts = await ethers.getSigners()

  for (const account of accounts) {
    console.info(account.address)
  }
})

module.exports = {
  networks: {
    localhost: {
      url: 'http://127.0.0.1:8545/',
      timeout: 120000,
      accounts: {
        mnemonic: "test test test test test test test test test test test junk",
        path: "m/44'/60'/0'/0",
        initialIndex: 0,
        count: 10,
        passphrase: ""
      }
    },
    hardhat: {
      allowUnlimitedContractSize: true
    },
    core: {
      url: CORE_RPC,
      chainId: 137,
      accounts: [CORE_DEPLOY_KEY]
    },
    sepolia: {
      url: SEPOLIA_RPC,
      chainId: 11155111,
      accounts: [SEPOLIA_DEPLOY_KEY]
    },
    holesky: {
      url: HOLESKY_RPC,
      chainId: 17000,
      accounts: [HOLESKY_DEPLOY_KEY]
    }
  },
  etherscan: {
    apiKey: {
      core: CORESCAN_API_KEY,
      sepolia: SEPOLIA_ETHERSCAN_API_KEY,
      holesky: HOLESKY_ETHERSCAN_API_KEY,
    },
    customChains: [
      {
        network: "core",
        chainId: 137,
        urls: {
          apiURL: "https://api.polygonscan.com/api",
          browserURL: "https://polygonscan.com/",
        },
      },
      {
        network: "holesky",
        chainId: 17000,
        urls: {
          apiURL: "https://api-holesky.etherscan.io/api",
          browserURL: "https://holesky.etherscan.io/",
        },
      },
      {
        network: "sepolia",
        chainId: 11155111,
        urls: {
          apiURL: "https://api-sepolia.etherscan.io/api",
          browserURL: "https://sepolia.etherscan.io/",
        },
      },
    ]
  },
  solidity: {
    version: "0.6.12",
    settings: {
      optimizer: {
        enabled: true,
        runs: 10
      }
    }
  },
  typechain: {
    outDir: "typechain",
    target: "ethers-v5",
  },
}