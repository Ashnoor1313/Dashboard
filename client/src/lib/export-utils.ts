import jsPDF from "jspdf";
import Papa from "papaparse";

export function exportToPDF(data: any[], filename: string = "report.pdf") {
  const doc = new jsPDF();
  
  doc.setFontSize(20);
  doc.text("ADmyBRAND Insights Report", 20, 20);
  
  doc.setFontSize(12);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 35);
  
  let yPosition = 50;
  
  data.forEach((item, index) => {
    if (yPosition > 280) {
      doc.addPage();
      yPosition = 20;
    }
    
    Object.entries(item).forEach(([key, value]) => {
      doc.text(`${key}: ${value}`, 20, yPosition);
      yPosition += 10;
    });
    
    yPosition += 10;
  });
  
  doc.save(filename);
}

export function exportToCSV(data: any[], filename: string = "report.csv") {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
