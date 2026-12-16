import type {Invoice} from '../domain/model';
import {money,venueDate} from '../domain/rules';
/** Tiny, self-contained one-page PDF for the fictional invoice, no external service or dependency. */
export function invoiceLines(i:Invoice):string[]{
 return [(i.presentation?.name||'THEATER NEW')+' | PRIVATE CINEMA','DEMO - NOT A TAX INVOICE','Invoice: '+i.number,'Issued: '+venueDate(Date.parse(i.issuedAt)),'Customer: '+i.customerName+' ('+i.customerEmail+')','Booking: '+i.bookingReference,'Confirmation: '+i.confirmationReference,'Payment: '+i.paymentReference+' | APPROVED (DEMO)','Transaction: '+i.transactionReference,'Room: '+i.roomName,'Session: '+i.date+' '+i.start+' | '+i.duration+' hours | '+i.guests+' guests','','ITEMIZED CHARGES','Room reservation: '+money(i.quote.baseMinor),...i.quote.extras.map(e=>e.name+' x '+e.quantity+': '+money(e.amountMinor)),'Booking fee: '+money(i.quote.feeMinor-(i.quote.lines||[]).reduce((n,l)=>n+l.amountMinor,0)),...(i.quote.lines||[]).map(l=>l.label+': '+money(l.amountMinor)),'Discount: - '+money(i.quote.discountMinor),'Tax (demo): '+money(i.quote.taxMinor),'','Total payable: '+money(i.quote.totalMinor),'Approved demo amount: '+money(i.paidMinor),'Balance: '+money(i.quote.totalMinor-i.paidMinor),'',i.presentation?.footer||'Fictional company and transaction. No actual payment or tax document.'];
}
export function invoicePdf(i:Invoice):Uint8Array{
 const safe=(x:string)=>x.normalize('NFKD').replace(/[^\x20-\x7e]/g,'?').replace(/[\\()]/g,'\\$&');
 const lines=invoiceLines(i).flatMap(x=>x.match(/.{1,74}/g)||['']);
 const leading=Math.min(24,Math.floor(730/Math.max(1,lines.length-1)));
 const stream='BT\n/F1 10 Tf\n46 795 Td\n'+lines.map((l,n)=>(n?'0 -'+leading+' Td\n':'')+'('+safe(l)+') Tj').join('\n')+'\nET';
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream'];
 let s='%PDF-1.4\n';const offsets=[0];objs.forEach((o,n)=>{offsets.push(s.length);s+=(n+1)+' 0 obj\n'+o+'\nendobj\n'});const at=s.length;s+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+at+'\n%%EOF\n';
 return new TextEncoder().encode(s);
}
export function downloadInvoice(i:Invoice){const bytes=invoicePdf(i),url=URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download=i.number+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
