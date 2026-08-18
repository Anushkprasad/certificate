/**
 * AlgoUniversity Certificate Studio - 1:1 Replica Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inputs
  const inpRecipient = document.getElementById('inp-recipient');
  const inpCourse = document.getElementById('inp-course');
  const inpDescription = document.getElementById('inp-description');
  const inpCertId = document.getElementById('inp-cert-id');
  const inpDate = document.getElementById('inp-date');
  const inpDuration = document.getElementById('inp-duration');
  const inpCredential = document.getElementById('inp-credential');
  const inpInst1Name = document.getElementById('inp-inst1-name');
  const inpInst1Title = document.getElementById('inp-inst1-title');
  const inpInst2Name = document.getElementById('inp-inst2-name');
  const inpInst2Title = document.getElementById('inp-inst2-title');

  // Displays
  const dispRecipient = document.getElementById('disp-recipient');
  const dispCourse = document.getElementById('disp-course');
  const dispDescription = document.getElementById('disp-description');
  const dispCertId = document.getElementById('disp-cert-id');
  const dispDate = document.getElementById('disp-date');
  const dispDuration = document.getElementById('disp-duration');
  const dispCredential = document.getElementById('disp-credential');
  const dispInst1Name = document.getElementById('disp-inst1-name');
  const dispInst1Title = document.getElementById('disp-inst1-title');
  const dispInst1Sig = document.getElementById('disp-inst1-sig');
  const dispInst2Name = document.getElementById('disp-inst2-name');
  const dispInst2Title = document.getElementById('disp-inst2-title');
  const dispInst2Sig = document.getElementById('disp-inst2-sig');

  // Controls
  const sidebarEditor = document.getElementById('sidebar-editor');
  const btnToggleEditor = document.getElementById('btn-toggle-editor');
  const btnCloseSidebar = document.getElementById('btn-close-sidebar');
  const btnReset = document.getElementById('btn-reset');
  const btnDownloadPng = document.getElementById('btn-download-png');
  const btnPrintPdf = document.getElementById('btn-print-pdf');

  // Reference Defaults
  const defaultData = {
    recipient: 'Anushka Prasad',
    course: 'Dev Season',
    description: 'A comprehensive program covering orientation and essential resources for developer success.',
    certId: 'AU-DEV-2026-0716-001',
    date: '16 July, 2026',
    duration: '4 Weeks',
    credential: 'Verified',
    inst1Name: 'Swapnil Daga',
    inst1Title: 'Instructor',
    inst2Name: 'Pankaj Singh',
    inst2Title: 'Co-Founder, AlgoUniversity'
  };

  /**
   * Update Certificate Display Elements
   */
  function updateCertificate() {
    // Recipient Name
    const recipientVal = inpRecipient.value.trim() || 'Anushka Prasad';
    dispRecipient.textContent = recipientVal;

    // Course Title Split
    const courseVal = inpCourse.value.trim();
    if (courseVal.includes('-')) {
      const parts = courseVal.split('-');
      const highlightPart = parts[0].trim() + ' -';
      const mainPart = parts.slice(1).join('-').trim();
      dispCourse.innerHTML = `<span class="c-highlight">${highlightPart}</span> <span class="c-main">${mainPart}</span>`;
    } else {
      dispCourse.innerHTML = `<span class="c-highlight">${courseVal}</span>`;
    }

    // Description
    dispDescription.textContent = inpDescription.value.trim();

    // Meta
    dispCertId.textContent = inpCertId.value.trim();
    dispDate.textContent = inpDate.value.trim();

    // Pillars
    dispDuration.textContent = inpDuration.value.trim();
    dispCredential.textContent = inpCredential.value.trim();

    // Instructors
    const inst1Val = inpInst1Name.value.trim();
    dispInst1Name.textContent = inst1Val;
    dispInst1Sig.textContent = inst1Val;
    dispInst1Title.textContent = inpInst1Title.value.trim();

    const inst2Val = inpInst2Name.value.trim();
    dispInst2Name.textContent = inst2Val;
    dispInst2Sig.textContent = inst2Val;
    dispInst2Title.textContent = inpInst2Title.value.trim();
  }

  function resetToReferenceData() {
    inpRecipient.value = defaultData.recipient;
    inpCourse.value = defaultData.course;
    inpDescription.value = defaultData.description;
    inpCertId.value = defaultData.certId;
    inpDate.value = defaultData.date;
    inpDuration.value = defaultData.duration;
    inpCredential.value = defaultData.credential;
    inpInst1Name.value = defaultData.inst1Name;
    inpInst1Title.value = defaultData.inst1Title;
    inpInst2Name.value = defaultData.inst2Name;
    inpInst2Title.value = defaultData.inst2Title;

    updateCertificate();
  }

  /**
   * Pixel-Perfect Landscape PNG Export
   */
  async function downloadCertificateHD() {
    const certNode = document.querySelector('.cert-outer-frame');
    if (!certNode) return;

    btnDownloadPng.disabled = true;
    const originalBtnText = btnDownloadPng.innerHTML;
    btnDownloadPng.innerHTML = 'Generating HD Image...';

    // Offscreen render container — attached to body, outside all clipping parents
    const renderContainer = document.createElement('div');
    renderContainer.style.cssText = [
      'position:fixed',
      'top:0',
      'left:-9999px',
      'width:1136px',
      'height:856px',
      'overflow:visible',
      'z-index:-1',
      'pointer-events:none',
    ].join(';');
    document.body.appendChild(renderContainer);

    try {
      // Deep-clone certificate into isolated container
      const clone = certNode.cloneNode(true);
      clone.style.cssText = [
        'position:static',
        'width:1136px',
        'height:856px',
        'margin:0',
        'transform:none',
        'box-shadow:none',
        'box-sizing:border-box',
      ].join(';');
      renderContainer.appendChild(clone);

      // Allow one frame for styles to apply
      await new Promise(res => requestAnimationFrame(res));
      await new Promise(res => setTimeout(res, 80));

      // Render — targets isolated clone, NOT the original clipped element
      const canvas = await html2canvas(clone, {
        scale: 2,            // 2272 × 1712 px output
        width: 1136,
        height: 856,
        windowWidth: 1200,
        windowHeight: 900,
        x: 0,
        y: 0,
        scrollX: 0,
        scrollY: 0,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
      });

      // Download full-resolution PNG
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const a = document.createElement('a');
      const safeName = (inpRecipient.value.trim() || 'Anushka_Prasad').replace(/\s+/g, '_');
      a.download = `AlgoUniversity_Certificate_${safeName}.png`;
      a.href = dataUrl;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

    } catch (err) {
      console.error('Export error:', err);
      alert('Export failed: ' + err.message);
    } finally {
      if (document.body.contains(renderContainer)) {
        document.body.removeChild(renderContainer);
      }
      btnDownloadPng.disabled = false;
      btnDownloadPng.innerHTML = originalBtnText;
    }
  }

  const inputs = [
    inpRecipient, inpCourse, inpDescription, inpCertId, inpDate,
    inpDuration, inpCredential, inpInst1Name, inpInst1Title,
    inpInst2Name, inpInst2Title
  ];

  inputs.forEach(input => {
    if (input) {
      input.addEventListener('input', updateCertificate);
    }
  });

  if (btnToggleEditor) {
    btnToggleEditor.addEventListener('click', () => {
      sidebarEditor.classList.toggle('collapsed');
    });
  }

  if (btnCloseSidebar) {
    btnCloseSidebar.addEventListener('click', () => {
      sidebarEditor.classList.add('collapsed');
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', resetToReferenceData);
  }

  if (btnDownloadPng) {
    btnDownloadPng.addEventListener('click', downloadCertificateHD);
  }

  if (btnPrintPdf) {
    btnPrintPdf.addEventListener('click', () => {
      window.print();
    });
  }

  updateCertificate();
});
