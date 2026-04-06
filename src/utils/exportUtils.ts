import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';

// Extend jsPDF with autotable for TypeScript
interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: any) => jsPDF;
}

/**
 * Generate a FULL BRANDED Spectrum Invoice or Workshop Report
 */
export const generatePDF = (title: string, columns: string[], data: any[][], fileName: string, isInvoice: boolean = false) => {
  const doc = new jsPDF() as jsPDFWithAutoTable;
  
  // 1. BRANDING (MECHANIC LUXE)
  doc.setFillColor(34, 34, 34); // Charcoal
  doc.rect(0, 0, 210, 50, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('SPECTRUM IGNITION', 15, 25);
  doc.setTextColor(46, 204, 113); // Spectrum Green
  doc.text('MOTORS', 115, 25);
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('HIGH-PRECISION AUTOMOTIVE | 24HR TURNAROUND', 15, 35);
  doc.text('HARARE ROAD | WORKSHOP GS-102 | ZIMBABWE', 15, 41);
  
  // 2. DOCUMENT METADATA
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(title.toUpperCase(), 15, 65);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Reference: ${fileName}`, 150, 65);
  doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 150, 71);

  // 3. DATA TABLE
  doc.autoTable({
    startY: 80,
    head: [columns],
    body: data,
    theme: 'grid',
    headStyles: { 
      fillColor: [34, 34, 34], // Charcoal Header
      textColor: [255, 255, 255],
      fontSize: 9,
      fontStyle: 'bold',
      halign: 'left'
    },
    bodyStyles: { 
      fontSize: 9,
      textColor: [50, 50, 50]
    },
    alternateRowStyles: { fillColor: [248, 248, 248] },
    margin: { left: 15, right: 15 }
  });

  // 4. TERMS AND CONDITIONS (If Invoice)
  if (isInvoice) {
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    doc.text('TERMS & CONDITIONS', 15, finalY);
    
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(120, 120, 120);
    const terms = [
      "1. All repairs come with a standard Spectrum Workmanship Guarantee.",
      "2. Parts remains property of Spectrum Ignition Motors until full payment is received.",
      "3. 24-Hour turnaround target refers to labor time under standard operating conditions.",
      "4. Please keep this document for your forensic maintenance history records."
    ];
    terms.forEach((line, i) => {
      doc.text(line, 15, finalY + 6 + (i * 4));
    });

    // Signature Area
    doc.setFontSize(8);
    doc.text('__________________________', 140, finalY + 15);
    doc.text('Lead Engineer Authorization', 140, finalY + 20);
  }

  // 5. FOOTER (PAGINATION)
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('FORENSIC-READY AUTOMOTIVE ERP | PRODUCED BY DRIVE-SYNC SYSTEM', 105, 290, { align: 'center' });
  }

  doc.save(`${fileName}.pdf`);
};

/**
 * Export HUMAN-READABLE data to audit-ready Excel spreadsheet
 */
export const exportToExcel = (data: any[], fileName: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Spectrum_ERP_Report');
  
  // Auto-fit columns
  const maxWidths = data.reduce((acc: any, row: any) => {
    Object.keys(row).forEach((key, i) => {
      const val = row[key] ? row[key].toString().length : 12;
      acc[i] = Math.max(acc[i] || 0, val, key.length);
    });
    return acc;
  }, []);
  
  worksheet['!cols'] = maxWidths.map((w: number) => ({ wch: w + 2 }));

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};
