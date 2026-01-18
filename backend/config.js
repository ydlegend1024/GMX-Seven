const chainConfig = {
    ethereum: {
        nativeCurrency: {
            label: "ETH",
            decimals: 18,
        },
        chainId: 1,
        rpcUrls: ["https://mainnet.infura.io/v3/"],
        blockExplorer: "https://etherscan.io"
    },
    avalanche: {
        nativeCurrency: {
            label: "AVAX",
            decimals: 18,
        },
        chainId: 43114,
        rpcUrls: ["https://avax-pokt.nodies.app/ext/bc/C/rpc"],
        blockExplorer: "https://snowtrace.io/"
    },
    holesky_ethereum: {
        nativeCurrency: {
            label: "Holesky ETH",
            decimals: 18,
        },
        chainId: 17000,
        rpcUrls: ["https://ethereum-holesky-rpc.publicnode.com"],
        blockExplorer: "https://holesky.etherscan.io"
    },
    sepolia_ethereum: {
        nativeCurrency: {
            label: "Sepolia ETH",
            decimals: 18,
        },
        chainId: 11155111,
        rpcUrls: ["https://ethereum-sepolia-rpc.publicnode.com"],
        blockExplorer: "https://sepolia.etherscan.io"
    },
}

module.exports = chainConfig