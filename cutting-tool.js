document.addEventListener('DOMContentLoaded', () => {
    const cuttingForm = document.getElementById('cutting-form');
    const blueprintContainer = document.getElementById('blueprint-container');

    if(cuttingForm) {
        cuttingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const type = document.getElementById('blouse-type').value;
            const length = parseFloat(document.getElementById('meas-length').value);
            const chest = parseFloat(document.getElementById('meas-chest').value);
            const waist = parseFloat(document.getElementById('meas-waist').value);
            const shoulder = parseFloat(document.getElementById('meas-shoulder').value);
            const sleeveLen = parseFloat(document.getElementById('meas-sleeve-len').value);

            // Generate the SVG Blueprint
            const svgContent = generateBlueprint(type, length, chest, waist, shoulder, sleeveLen);
            blueprintContainer.innerHTML = svgContent;
        });
    }
});

function generateBlueprint(type, length, chest, waist, shoulder, sleeveLen) {
    // Scaling factor: 1 inch = 12 pixels for visual representation
    const S = 12; 

    // Basic Drafting Math
    const backWidth = (chest / 4) + 1.5; // Chest/4 + seam allowance
    const armholeDepth = (chest / 6) + 1; 
    const neckWidth = 2.5;
    const shoulderHalf = shoulder / 2;

    // SVG Canvas Dimensions
    const svgWidth = 800;
    const svgHeight = 600;

    let svgStr = `<svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="blueprint-svg">`;
    
    // --- DRAW BACK BODICE ---
    const bX = 50, bY = 50; // Starting point Back
    const bW = backWidth * S;
    const bH = length * S;
    const bArmY = armholeDepth * S;
    const bNeckW = neckWidth * S;
    
    // Coordinates
    const p1 = `${bX},${bY}`; // Top left (center back neck)
    const p2 = `${bX + bNeckW},${bY}`; // Neck edge
    const p3 = `${bX + (shoulderHalf * S)},${bY + (1*S)}`; // Shoulder drop
    const p4 = `${bX + bW},${bY + bArmY}`; // Armhole bottom
    const p5 = `${bX + bW},${bY + bH}`; // Bottom side
    const p6 = `${bX},${bY + bH}`; // Center back bottom

    svgStr += `
        <!-- Back Bodice -->
        <path class="fabric-path" d="M ${p1} L ${p2} L ${p3} Q ${bX + bW},${bY + (bArmY/2)} ${p4} L ${p5} L ${p6} Z" />
        <path class="seam-line" d="M ${bX},${bY} L ${bX},${bY+bH}" /> <!-- Fold Line -->
        <text x="${bX + 20}" y="${bY + (bH/2)}" class="blueprint-text">BACK PIECE</text>
        <text x="${bX + 5}" y="${bY + (bH/2) + 15}" class="blueprint-text">(Cut on Fold)</text>
    `;

    // --- DRAW FRONT BODICE ---
    const fX = bX + bW + 80; // Offset from Back
    const fY = 50;
    const fW = ((chest / 4) + 2) * S; // Front usually has more allowance for darts
    const fH = (length + 1) * S; // Front is slightly longer for bust
    const fNeckD = 6 * S; // Front neck depth
    
    const fp1 = `${fX},${fY}`; // Center front neck
    const fp2 = `${fX - bNeckW},${fY}`; // Neck edge
    const fp3 = `${fX - (shoulderHalf * S)},${fY + (1*S)}`; // Shoulder drop
    const fp4 = `${fX - fW},${fY + bArmY}`; // Armhole bottom
    const fp5 = `${fX - fW},${fY + fH}`; // Side bottom
    const fp6 = `${fX},${fY + fH}`; // Center front bottom

    let frontPath = `M ${fp1} L ${fp2} L ${fp3} Q ${fX - fW},${fY + (bArmY/2)} ${fp4} L ${fp5} L ${fp6} Z`;
    
    // Modify slightly if princess cut
    if(type === 'princess') {
        // Draw an inner line to simulate princess cut seam
        svgStr += `<path class="seam-line" d="M ${fX - (fW/2)},${fY + bArmY} Q ${fX - (fW/3)},${fY + (fH/2)} ${fX - (fW/3)},${fY + fH}" />`;
    } else if (type === 'katori') {
        // Draw katori curve
        svgStr += `<path class="seam-line" d="M ${fX},${fY + fNeckD + 20} Q ${fX - (fW/2)},${fY + fNeckD + 40} ${fX - (fW/2)},${fY + fH - 50}" />`;
    }

    svgStr += `
        <!-- Front Bodice -->
        <path class="fabric-path" d="${frontPath}" />
        <path class="seam-line" d="M ${fp1} Q ${fX - (bNeckW/2)},${fY + (fNeckD/2)} ${fX},${fY + fNeckD}" /> <!-- Neck curve -->
        <text x="${fX - fW + 20}" y="${fY + (fH/2)}" class="blueprint-text">FRONT PIECE</text>
        <text x="${fX - fW + 20}" y="${fY + (fH/2) + 15}" class="blueprint-text">(${type.toUpperCase()})</text>
    `;

    // --- DRAW SLEEVE ---
    const sX = bX;
    const sY = bY + bH + 60; // Below bodices
    const sLen = sleeveLen * S;
    const sWidth = ((chest / 6) + 1.5) * S; // Sleeve width
    const sCap = 3.5 * S; // Cap height

    const sp1 = `${sX + sWidth},${sY}`; // Top center
    const sp2 = `${sX + (sWidth*2)},${sY + sCap}`; // Right underarm
    const sp3 = `${sX + (sWidth*1.5)},${sY + sLen}`; // Right hem
    const sp4 = `${sX + (sWidth*0.5)},${sY + sLen}`; // Left hem
    const sp5 = `${sX},${sY + sCap}`; // Left underarm

    svgStr += `
        <!-- Sleeve -->
        <path class="fabric-path" d="M ${sp1} Q ${sX + (sWidth*1.5)},${sY} ${sp2} L ${sp3} L ${sp4} L ${sp5} Q ${sX + (sWidth*0.5)},${sY} ${sp1} Z" />
        <path class="seam-line" d="M ${sp1} L ${sX + sWidth},${sY + sLen}" /> <!-- Center fold line -->
        <text x="${sX + sWidth - 25}" y="${sY + (sLen/2)}" class="blueprint-text">SLEEVE (x2)</text>
    `;

    // --- MEASUREMENT LABELS ---
    svgStr += `
        <text x="${bX + 10}" y="${bY - 10}" class="blueprint-text" fill="#ff4842">Chest: ${chest}" | Waist: ${waist}"</text>
        <text x="${sX + 10}" y="${sY - 10}" class="blueprint-text" fill="#ff4842">Sleeve Len: ${sleeveLen}"</text>
    `;

    svgStr += `</svg>`;
    return svgStr;
}
