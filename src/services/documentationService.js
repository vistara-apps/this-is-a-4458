import axios from 'axios';

class DocumentationService {
  constructor() {
    this.xLayerDocs = null;
    this.okieFinanceDocs = null;
    this.lastUpdated = null;
  }

  // Fetch X Layer documentation
  async fetchXLayerDocs() {
    try {
      // Simulating X Layer docs API - replace with actual endpoint
      const response = await axios.get('/api/xlayer/docs', {
        timeout: 10000
      });
      
      this.xLayerDocs = {
        network: response.data.network || {
          chainId: 196,
          name: 'X Layer Mainnet',
          rpcUrl: 'https://rpc.xlayer.tech',
          explorerUrl: 'https://www.oklink.com/xlayer'
        },
        contracts: response.data.contracts || {
          router: '0x2626664c2603336E57B271c5C0b26F421741e481',
          factory: '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73',
          weth: '0x5A77f1443D16ee5761d310e38b62f77f726bC71c'
        },
        apis: response.data.apis || {
          swap: '/api/v1/swap',
          pools: '/api/v1/pools',
          tokens: '/api/v1/tokens'
        },
        gasSettings: response.data.gasSettings || {
          gasPrice: '20000000000', // 20 gwei
          gasLimit: '300000'
        }
      };
      
      return this.xLayerDocs;
    } catch (error) {
      console.error('Failed to fetch X Layer docs:', error);
      // Fallback to hardcoded values
      this.xLayerDocs = {
        network: {
          chainId: 196,
          name: 'X Layer Mainnet',
          rpcUrl: 'https://rpc.xlayer.tech',
          explorerUrl: 'https://www.oklink.com/xlayer'
        },
        contracts: {
          router: '0x2626664c2603336E57B271c5C0b26F421741e481',
          factory: '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73',
          weth: '0x5A77f1443D16ee5761d310e38b62f77f726bC71c'
        },
        apis: {
          swap: '/api/v1/swap',
          pools: '/api/v1/pools',
          tokens: '/api/v1/tokens'
        },
        gasSettings: {
          gasPrice: '20000000000',
          gasLimit: '300000'
        }
      };
      return this.xLayerDocs;
    }
  }

  // Fetch Okie Finance documentation
  async fetchOkieFinanceDocs() {
    try {
      // Simulating Okie Finance docs API - replace with actual endpoint
      const response = await axios.get('/api/okie/docs', {
        timeout: 10000
      });
      
      this.okieFinanceDocs = {
        pools: response.data.pools || [
          {
            id: 'USDC-WETH',
            address: '0x1234567890123456789012345678901234567890',
            token0: 'USDC',
            token1: 'WETH',
            fee: 0.3,
            liquidity: '1250000',
            volume24h: '850000'
          },
          {
            id: 'WETH-OKB',
            address: '0x2345678901234567890123456789012345678901',
            token0: 'WETH',
            token1: 'OKB',
            fee: 0.3,
            liquidity: '980000',
            volume24h: '620000'
          }
        ],
        tokens: response.data.tokens || [
          {
            symbol: 'USDC',
            address: '0x74b7F16337b8972027F6196A17a631aC6dE26d22',
            decimals: 6,
            name: 'USD Coin'
          },
          {
            symbol: 'WETH',
            address: '0x5A77f1443D16ee5761d310e38b62f77f726bC71c',
            decimals: 18,
            name: 'Wrapped Ether'
          },
          {
            symbol: 'OKB',
            address: '0x3F4B6664338F23d2397c953f2AB4Ce8031663f80',
            decimals: 18,
            name: 'OKB Token'
          }
        ],
        strategies: response.data.strategies || [
          {
            name: 'Yield Farming',
            description: 'Provide liquidity to earn trading fees and rewards',
            apy: '12.5%',
            riskLevel: 'Medium'
          },
          {
            name: 'Arbitrage',
            description: 'Exploit price differences across different pools',
            apy: '8.2%',
            riskLevel: 'Low'
          }
        ]
      };
      
      return this.okieFinanceDocs;
    } catch (error) {
      console.error('Failed to fetch Okie Finance docs:', error);
      // Fallback to hardcoded values
      this.okieFinanceDocs = {
        pools: [
          {
            id: 'USDC-WETH',
            address: '0x1234567890123456789012345678901234567890',
            token0: 'USDC',
            token1: 'WETH',
            fee: 0.3,
            liquidity: '1250000',
            volume24h: '850000'
          }
        ],
        tokens: [
          {
            symbol: 'USDC',
            address: '0x74b7F16337b8972027F6196A17a631aC6dE26d22',
            decimals: 6,
            name: 'USD Coin'
          },
          {
            symbol: 'WETH',
            address: '0x5A77f1443D16ee5761d310e38b62f77f726bC71c',
            decimals: 18,
            name: 'Wrapped Ether'
          }
        ],
        strategies: [
          {
            name: 'Yield Farming',
            description: 'Provide liquidity to earn trading fees and rewards',
            apy: '12.5%',
            riskLevel: 'Medium'
          }
        ]
      };
      return this.okieFinanceDocs;
    }
  }

  // Initialize documentation
  async initialize() {
    try {
      await Promise.all([
        this.fetchXLayerDocs(),
        this.fetchOkieFinanceDocs()
      ]);
      this.lastUpdated = new Date();
      return true;
    } catch (error) {
      console.error('Failed to initialize documentation service:', error);
      return false;
    }
  }

  // Get combined documentation for agents
  getCombinedDocs() {
    return {
      xLayer: this.xLayerDocs,
      okieFinance: this.okieFinanceDocs,
      lastUpdated: this.lastUpdated
    };
  }

  // Check if docs need refresh (every 30 minutes)
  needsRefresh() {
    if (!this.lastUpdated) return true;
    const thirtyMinutes = 30 * 60 * 1000;
    return Date.now() - this.lastUpdated.getTime() > thirtyMinutes;
  }
}

export default new DocumentationService();