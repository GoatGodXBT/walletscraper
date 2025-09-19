const fs = require('fs');
const path = require('path');

// Function to extract wallet addresses from the Solscan URLs
function extractWalletsFromHtml(htmlContent) {
  const walletRegex = /https:\/\/solscan\.io\/account\/([a-zA-Z0-9]+)/g;
  let wallets = [];
  let match;

  // Loop through each match of the regex and store the wallet address
  while ((match = walletRegex.exec(htmlContent)) !== null) {
    wallets.push(match[1]); // Push only the wallet part
  }

  return wallets;
}

// Function to write the extracted wallets to a CSV file
function writeWalletsToCsv(wallets, outputFile) {
  const csvContent = wallets.join('\n');
  fs.writeFileSync(outputFile, csvContent, 'utf-8');
  console.log(`Successfully written ${wallets.length} wallet(s) to ${outputFile}`);
}

// Main function to process the input file
function processHtmlFile(inputFile, outputFile) {
  // Read the HTML file content
  const htmlContent = fs.readFileSync(inputFile, 'utf-8');
  
  // Extract the wallets
  const wallets = extractWalletsFromHtml(htmlContent);
  
  if (wallets.length === 0) {
    console.log('No wallets found in the provided HTML.');
    return;
  }

  // Write wallets to CSV
  writeWalletsToCsv(wallets, outputFile);
}

// Specify the input and output files
const inputFilePath = path.join(__dirname, 'input.txt');  // Update this path as necessary
const outputFilePath = path.join(__dirname, 'wallets.csv'); // Output CSV file

// Run the script
processHtmlFile(inputFilePath, outputFilePath);
