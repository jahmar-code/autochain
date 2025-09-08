import Web3 from 'web3';

const connectMetaMask = async () => {
  if (window.ethereum) {
    try {
      const web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const accounts = await web3.eth.getAccounts();
      return accounts[0];
    } catch (error) {
      console.error("Error connecting to MetaMask:", error);
    }
  } else {
    console.log("MetaMask not installed");
  }
};
