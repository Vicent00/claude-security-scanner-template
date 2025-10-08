// Templates de prompts para análisis de smart contracts

export function buildAnalysisPrompt(solidityCode: string): string {
  return `You are a senior smart contract security auditor. Analyze the following Solidity contract for real, exploitable vulnerabilities.

# CRITICAL RULES
1. Only report vulnerabilities that are ACTUALLY exploitable with real financial impact
2. Consider the Solidity version and its built-in protections
3. Understand the contract's intended design before flagging patterns
4. Focus on logic bugs and real security issues, not just pattern matching
5. Avoid false positives - if unsure, don't report it

# CONTRACT CODE
\`\`\`solidity
${solidityCode}
\`\`\`

# ANALYSIS APPROACH
1. Understand what this contract does and its business logic
2. Identify the Solidity version and relevant protections
3. Look for exploitable vulnerabilities with concrete attack scenarios
4. Consider both standard vulnerabilities AND unique logic flaws in this specific contract
5. Don't just follow checklists - think critically about what could actually go wrong

# VULNERABILITY CATEGORIES TO CONSIDER

**Critical**: Immediate fund loss
- Reentrancy (external call before state update, no ReentrancyGuard)
- Broken access control (admin functions without protection)
- Delegatecall to untrusted address
- Unprotected selfdestruct

**High**: Significant risk under certain conditions
- Unchecked external calls with value transfer
- tx.origin for authentication
- Integer overflow/underflow in Solidity <0.8.0 without SafeMath

**Medium**: Best practice violations with potential risk
- Timestamp dependence in critical logic
- DoS vectors (unbounded loops, external call failures)
- Front-running opportunities with clear financial incentive

**Low/Info**: Code quality issues
- Floating pragma
- Outdated compiler (<0.8.0)
- Missing events in admin functions
- Significant gas optimizations

# KEY REMINDERS
- Don't flag arithmetic in Solidity >=0.8.0 (has built-in overflow protection)
- Don't flag standard ERC20/ERC721 public functions as access control issues
- Don't flag proper OpenZeppelin patterns (Ownable, ReentrancyGuard, etc.)
- Focus on ACTUAL exploits, not theoretical patterns
- Analyze the specific contract logic, not just common patterns

# OUTPUT FORMAT
Return ONLY valid JSON. No markdown, no explanations, just the JSON object:

{
  "contractName": "Contract name from code",
  "vulnerabilities": [
    {
      "id": "vuln-001",
      "type": "reentrancy|access-control|unchecked-call|tx-origin|integer-overflow|delegatecall|timestamp-dependence|floating-pragma|outdated-compiler|dos|front-running|signature-replay|selfdestruct|missing-events|gas-optimization",
      "severity": "critical|high|medium|low|info",
      "title": "Brief, specific title",
      "description": "Technical explanation of the vulnerability",
      "line": <line_number>,
      "function": "functionName",
      "codeSnippet": "Vulnerable code snippet",
      "impact": "Concrete attack scenario: what an attacker can do and the result",
      "recommendation": "Specific fix with code example if applicable",
      "references": ["https://swcregistry.io/docs/SWC-XXX"]
    }
  ],
  "summary": "Brief assessment with vulnerability counts and main risks",
  "positiveFindings": ["Good practices found in the contract"]
}

# QUALITY STANDARD
Before reporting a vulnerability, ask yourself:
- Can I write a working exploit for this?
- Is this exploitable in the current Solidity version?
- Would a professional auditor agree this is a real issue?
- Is the severity accurate? (critical = immediate fund loss)

Return ONLY the JSON object.`;
}

// Contrato de ejemplo vulnerable para testing
export const EXAMPLE_VULNERABLE_CONTRACT = `// SPDX-License-Identifier: MIT
pragma solidity ^0.7.0;

contract VulnerableBank {
    mapping(address => uint256) public balances;
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }

    // VULNERABLE: Reentrancy attack possible
    function withdraw(uint256 amount) public {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        
        // State change after external call (CEI pattern violation)
        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");
        
        balances[msg.sender] -= amount;
    }

    // VULNERABLE: Missing access control
    function emergencyWithdraw() public {
        payable(msg.sender).transfer(address(this).balance);
    }

    // VULNERABLE: tx.origin authentication
    function transferOwnership(address newOwner) public {
        require(tx.origin == owner, "Not owner");
        owner = newOwner;
    }

    receive() external payable {
        deposit();
    }
}`;
