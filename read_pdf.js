const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('/Users/jarsson/Downloads/doce-infancia-gestao/Documentos/PPP_DOCE_INFANCIA_2026.pdf');

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('/Users/jarsson/Escola/doce-infancia-gestao/ppp_text.txt', data.text);
    console.log('PDF extracted successfully to ppp_text.txt');
}).catch(err => {
    console.error('Error reading PDF:', err);
});
