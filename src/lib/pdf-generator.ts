import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CycleCompliance, CPDEntry, CPD_CATEGORY_LABELS } from './types';
import { DISCLAIMER_TEXT, RULES_LAST_UPDATED } from './constants';

export function generateCompliancePDF(
  compliance: CycleCompliance,
  entries: readonly CPDEntry[]
): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Title
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('HKICPA CPD Compliance Report', pageWidth / 2, y, { align: 'center' });
  y += 10;

  // Cycle period
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(
    `Rolling 3-Year Period: ${compliance.cycleStartYear} - ${compliance.cycleEndYear}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 10;

  // Generated date
  doc.setFontSize(9);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-HK')}`, pageWidth / 2, y, {
    align: 'center',
  });
  doc.setTextColor(0);
  y += 12;

  // Overall Status
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  const statusText = compliance.isFullyCompliant ? 'COMPLIANT' : 'NOT COMPLIANT';
  const statusColor: [number, number, number] = compliance.isFullyCompliant ? [22, 163, 74] : [220, 38, 38];
  doc.setTextColor(...statusColor);
  doc.text(`Overall Status: ${statusText}`, 14, y);
  doc.setTextColor(0);
  y += 10;

  // Summary table
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Summary', 14, y);
  y += 2;

  autoTable(doc, {
    startY: y,
    head: [['Metric', 'Value', 'Required', 'Status']],
    body: [
      [
        'Total CPD Hours',
        compliance.totalHours.toFixed(1),
        compliance.requiredTotal.toString(),
        compliance.isTotalCompliant ? 'Pass' : 'Fail',
      ],
      [
        'Total Verifiable',
        compliance.totalVerifiable.toFixed(1),
        '-',
        '-',
      ],
      [
        'Total Non-Verifiable',
        compliance.totalNonVerifiable.toFixed(1),
        `Cap: ${compliance.nonVerifiableCap}`,
        compliance.isNonVerifiableOverCap ? 'Over Cap' : 'OK',
      ],
    ],
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
    styles: { fontSize: 10 },
  });

  y = (doc as any).lastAutoTable.finalY + 10;

  // Per-year breakdown
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Annual Breakdown', 14, y);
  y += 2;

  autoTable(doc, {
    startY: y,
    head: [['Year', 'Total Hours', 'Verifiable', 'Non-Verifiable', 'Required Verifiable', 'Status']],
    body: compliance.years.map(yr => [
      yr.year.toString(),
      yr.totalHours.toFixed(1),
      yr.verifiableHours.toFixed(1),
      yr.nonVerifiableHours.toFixed(1),
      yr.requiredVerifiable.toString(),
      yr.isVerifiableCompliant ? 'Pass' : 'Fail',
    ]),
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
    styles: { fontSize: 10 },
  });

  y = (doc as any).lastAutoTable.finalY + 10;

  // CPD Entries Detail
  const cycleEntries = entries.filter(e => {
    const year = new Date(e.date).getFullYear();
    return year >= compliance.cycleStartYear && year <= compliance.cycleEndYear;
  });

  if (cycleEntries.length > 0) {
    // Check if we need a new page
    if (y > 240) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('CPD Entries Detail', 14, y);
    y += 2;

    autoTable(doc, {
      startY: y,
      head: [['Date', 'Hours', 'Type', 'Category', 'Description']],
      body: cycleEntries
        .sort((a, b) => a.date.localeCompare(b.date))
        .map(e => [
          e.date,
          e.hours.toFixed(1),
          e.type === 'verifiable' ? 'Verifiable' : 'Non-Verifiable',
          CPD_CATEGORY_LABELS[e.category],
          e.description.substring(0, 60) + (e.description.length > 60 ? '...' : ''),
        ]),
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] },
      styles: { fontSize: 8 },
      columnStyles: {
        4: { cellWidth: 50 },
      },
    });
  }

  // Affiliate course recommendation section (last page, before footer)
  const lastTableY = (doc as any).lastAutoTable?.finalY ?? y;
  let adY = lastTableY + 12;

  if (adY > 230) {
    doc.addPage();
    adY = 20;
  }

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(166, 122, 40); // Gold accent
  doc.text('Recommended CPD Courses', 14, adY);
  adY += 5;

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(80);

  const courseAds = [
    'Kaplan — Auditing & Assurance Standards Update 2026 (8h verifiable) — HK$1,280',
    'GetCourse — Hong Kong Taxation Advanced Workshop (10h verifiable) — HK$1,980',
    'BDO Academy — Management & Leadership for Accountants (6h verifiable) — HK$980',
  ];

  courseAds.forEach(line => {
    doc.text(`• ${line}`, 18, adY);
    adY += 4.5;
  });

  doc.setFontSize(7);
  doc.setTextColor(130);
  doc.text('Visit our website for full course listings and exclusive member discounts.', 14, adY + 2);

  // Footer disclaimer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(150);
    doc.text(
      `${DISCLAIMER_TEXT} (Rules as of ${RULES_LAST_UPDATED})`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth - 14,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'right' }
    );
  }

  // Save
  doc.save(`cpd-compliance-report-${compliance.cycleStartYear}-${compliance.cycleEndYear}.pdf`);
}
