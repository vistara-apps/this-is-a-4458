import '@testing-library/jest-dom';

// Mock environment variables
global.process = {
  env: {
    VITE_VISTARA_API_URL: 'https://agents.vistara.dev',
    VITE_X_LAYER_RPC_URL: 'https://rpc.xlayer.tech',
    VITE_OKIE_FINANCE_API: 'https://api.okie.finance'
  }
};