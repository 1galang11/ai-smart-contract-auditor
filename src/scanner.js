
// Mock scanner for demonstration purposes
function scanNewContracts(callback) {
    setInterval(() => {
        const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
        const mockSourceCode = `
            pragma solidity ^0.8.0;
            contract Vulnerable {
                mapping(address => uint) public balances;
                function withdraw() public {
                    uint bal = balances[msg.sender];
                    require(bal > 0);
                    (bool sent, ) = msg.sender.call{value: bal}("");
                    require(sent, "Failed to send Ether");
                    balances[msg.sender] = 0;
                }
            }
        `;
        callback(mockAddress, mockSourceCode);
    }, 15000); // Trigger every 15 seconds
}

module.exports = { scanNewContracts };
