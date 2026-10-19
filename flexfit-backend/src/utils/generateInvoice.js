const PDFDocument = require('pdfkit');

const generateInvoice = (order, res) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
        'Content-Disposition',
        `attachment; filename=Invoice_${order.orderNumber}_${Date.now()}.pdf`
    );

    doc.pipe(res);

    // Header
    doc
        .fillColor('#db2777')
        .fontSize(26)
        .font('Helvetica-Bold')
        .text('FlexFit', 50, 50)
        .fillColor('#111827')
        .fontSize(10)
        .font('Helvetica')
        .text('AI-Powered Multi-Vendor Fashion Marketplace', 50, 80)
        .text('Colombo, Sri Lanka', 50, 95)
        .text('support@flexfit.lk', 50, 110);

    // Invoice title
    doc
        .fillColor('#111827')
        .fontSize(20)
        .font('Helvetica-Bold')
        .text('INVOICE', 400, 50, { align: 'right' });

    doc
        .fontSize(10)
        .font('Helvetica')
        .text(`Invoice #: ${order.orderNumber}`, 400, 80, { align: 'right' })
        .text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 400, 95, { align: 'right' })
        .text(`Status: ${order.status}`, 400, 110, { align: 'right' });

    // Customer info
    doc
        .moveDown(3)
        .fillColor('#6b7280')
        .fontSize(10)
        .text('BILL TO', 50, 180)
        .fillColor('#111827')
        .font('Helvetica-Bold')
        .text(order.user?.name || 'Customer', 50, 195)
        .font('Helvetica')
        .text(order.user?.email || '', 50, 210)
        .text([order.shippingAddress.street, order.shippingAddress.street2].filter(Boolean).join(', '), 50, 225)
        .text([order.shippingAddress.city, order.shippingAddress.district || order.shippingAddress.state, order.shippingAddress.country].filter(Boolean).join(', '), 50, 240)
        .text([order.shippingAddress.postalCode, order.shippingAddress.phone ? `Tel: ${order.shippingAddress.phone}` : ''].filter(Boolean).join(' | '), 50, 255);

    // Table header
    const tableTop = 300;
    doc
        .fillColor('#f3f4f6')
        .rect(50, tableTop - 5, 495, 25)
        .fill();

    doc
        .fillColor('#374151')
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('ITEM', 60, tableTop)
        .text('SIZE', 300, tableTop)
        .text('QTY', 360, tableTop)
        .text('PRICE', 410, tableTop)
        .text('TOTAL', 470, tableTop);

    // Items
    let y = tableTop + 30;
    doc.font('Helvetica').fillColor('#111827');

    order.items.forEach((item) => {
        doc
            .text(item.name.substring(0, 32), 60, y)
            .text(item.size || '-', 300, y)
            .text(String(item.quantity), 360, y)
            .text(`LKR ${item.price.toLocaleString()}`, 410, y)
            .text(`LKR ${(item.price * item.quantity).toLocaleString()}`, 470, y);
        y += 22;
    });

    // Totals
    y += 20;
    doc
        .moveTo(50, y)
        .lineTo(545, y)
        .strokeColor('#e5e7eb')
        .stroke();

    y += 15;
    const totalsX = 380;

    doc.fontSize(10).fillColor('#374151');
    doc.text('Subtotal:', totalsX, y).text(`LKR ${order.itemsPrice.toLocaleString()}`, 470, y);
    y += 18;
    doc.text('Shipping:', totalsX, y).text(`LKR ${order.shippingPrice.toLocaleString()}`, 470, y);
    y += 18;
    doc.text('Tax (8%):', totalsX, y).text(`LKR ${order.taxPrice.toLocaleString()}`, 470, y);
    y += 25;

    doc
        .font('Helvetica-Bold')
        .fillColor('#db2777')
        .fontSize(12)
        .text('Total:', totalsX, y)
        .text(`LKR ${order.totalPrice.toLocaleString()}`, 460, y);

    // Footer
    doc
        .fillColor('#9ca3af')
        .fontSize(9)
        .font('Helvetica')
        .text(
            'Thank you for shopping with FlexFit. For queries, contact support@flexfit.lk',
            50,
            750,
            { align: 'center', width: 495 }
        );

    doc.end();
};

module.exports = generateInvoice;