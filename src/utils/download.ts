/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Order, Product } from '../types';

/**
 * Trigger browser file download of content with specific filename and MIME type.
 */
export function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates a beautifully formatted HTML Invoice for an Order.
 */
export function generateHTMLInvoice(order: Order): string {
  const itemsRows = order.items.map((item, idx) => {
    const colorStr = item.selectedColor ? `Color: ${item.selectedColor}` : '';
    const sizeStr = item.selectedSize ? `Size: ${item.selectedSize}` : '';
    const variantDesc = [colorStr, sizeStr].filter(Boolean).join(', ');
    const itemTotal = item.product.price * item.quantity;
    
    return `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px;">
          <div style="font-weight: 600; color: #1e293b;">${item.product.name}</div>
          ${variantDesc ? `<div style="font-size: 11px; color: #64748b; margin-top: 2px;">${variantDesc}</div>` : ''}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #334155;">₹${item.product.price}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #334155; text-align: center;">${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; font-weight: 600; color: #0f172a; text-align: right;">₹${itemTotal}</td>
      </tr>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Invoice - ${order.id}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #334155;
      line-height: 1.5;
      padding: 40px;
      background-color: #f8fafc;
    }
    .invoice-card {
      max-width: 800px;
      margin: 0 auto;
      background: #ffffff;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05);
      border: 1px solid #e2e8f0;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #f1f5f9;
      padding-bottom: 24px;
      margin-bottom: 24px;
    }
    .logo-container {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .logo-badge {
      background-color: #2563eb;
      color: white;
      font-weight: 900;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      font-size: 18px;
    }
    .brand-title {
      font-size: 20px;
      font-weight: 850;
      letter-spacing: 0.05em;
      color: #0f172a;
    }
    .invoice-title {
      font-size: 24px;
      font-weight: 800;
      color: #1e293b;
      text-align: right;
    }
    .order-meta {
      font-size: 12px;
      color: #64748b;
      text-align: right;
      margin-top: 4px;
    }
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      margin-bottom: 32px;
    }
    .details-section h3 {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #94a3b8;
      margin-bottom: 8px;
      border-bottom: 1px solid #f1f5f9;
      padding-bottom: 4px;
    }
    .details-text {
      font-size: 14px;
      color: #1e293b;
    }
    .table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 32px;
    }
    .table th {
      background-color: #f8fafc;
      padding: 12px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      color: #64748b;
      text-align: left;
      border-bottom: 2px solid #e2e8f0;
    }
    .totals-container {
      display: flex;
      justify-content: flex-end;
    }
    .totals-table {
      width: 300px;
      font-size: 14px;
    }
    .totals-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      color: #64748b;
    }
    .totals-row.grand-total {
      border-top: 2px solid #e2e8f0;
      padding-top: 12px;
      margin-top: 6px;
      font-size: 18px;
      font-weight: 800;
      color: #0f172a;
    }
    .footer {
      text-align: center;
      margin-top: 48px;
      font-size: 12px;
      color: #94a3b8;
      border-top: 1px solid #e2e8f0;
      padding-top: 24px;
    }
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .invoice-card {
        box-shadow: none;
        border: none;
        padding: 0;
      }
    }
  </style>
</head>
<body>
  <div class="invoice-card">
    <div class="header">
      <div class="logo-container">
        <div class="logo-badge">ES</div>
        <div>
          <div class="brand-title">E-SHOPY</div>
          <div style="font-size: 11px; color: #64748b;">Secure Premium Marketplace</div>
        </div>
      </div>
      <div>
        <div class="invoice-title">TAX INVOICE</div>
        <div class="order-meta">
          <strong>Order ID:</strong> ${order.id}<br>
          <strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}<br>
          <strong>Payment:</strong> ${order.paymentMethod}
        </div>
      </div>
    </div>

    <div class="details-grid">
      <div class="details-section">
        <h3>Billed To</h3>
        <div class="details-text">
          <strong style="font-size: 15px; color: #0f172a;">${order.address.name}</strong><br>
          ${order.address.street}<br>
          ${order.address.city}, ${order.address.state} - ${order.address.zipCode}<br>
          Phone: ${order.address.phone}
        </div>
      </div>
      <div class="details-section">
        <h3>Seller Information</h3>
        <div class="details-text">
          <strong style="font-size: 15px; color: #0f172a;">Siddu Retailers Ltd.</strong><br>
          GSTIN: 29AAAAA1111A1Z1<br>
          Bengaluru Urban, Karnataka, 560001<br>
          support@eshopy.com
        </div>
      </div>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th style="width: 50%;">Product Details</th>
          <th style="width: 15%;">Unit Price</th>
          <th style="width: 15%; text-align: center;">Qty</th>
          <th style="width: 20%; text-align: right;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${itemsRows}
      </tbody>
    </table>

    <div class="totals-container">
      <div class="totals-table">
        <div class="totals-row">
          <span>Subtotal</span>
          <span>₹${order.subtotal}</span>
        </div>
        ${order.discount > 0 ? `
        <div class="totals-row" style="color: #16a34a; font-weight: 600;">
          <span>Discount Applied</span>
          <span>-₹${order.discount}</span>
        </div>` : ''}
        <div class="totals-row">
          <span>Shipping Charges</span>
          <span>${order.shipping === 0 ? 'FREE' : `₹${order.shipping}`}</span>
        </div>
        <div class="totals-row">
          <span>Taxes (18% GST)</span>
          <span>₹${order.tax}</span>
        </div>
        <div class="totals-row grand-total">
          <span>Grand Total</span>
          <span>₹${order.total}</span>
        </div>
      </div>
    </div>

    <div class="footer">
      <p>Thank you for shopping with E-Shopy! This is a computer-generated tax invoice and requires no signature.</p>
      <p style="margin-top: 6px; font-weight: 500; color: #64748b;">E-Shopy Sandbox Environment Verification Approved</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Triggers download of the Order Invoice as an elegant HTML file.
 */
export function downloadOrderInvoice(order: Order) {
  const htmlContent = generateHTMLInvoice(order);
  const filename = `eshopy_invoice_${order.id}.html`;
  triggerFileDownload(htmlContent, filename, 'text/html');
}

/**
 * Generates and downloads a CSV report of orders.
 */
export function downloadSalesReport(orders: Order[], title: string = 'sales_report') {
  const headers = ['Order ID', 'Customer Name', 'Customer Phone', 'Date', 'Payment Method', 'Subtotal (INR)', 'Discount (INR)', 'Shipping (INR)', 'Tax (INR)', 'Total Amount (INR)', 'Status'];
  
  const csvRows = [
    headers.join(','),
    ...orders.map(order => {
      const row = [
        order.id,
        `"${order.address.name.replace(/"/g, '""')}"`,
        order.address.phone,
        new Date(order.createdAt).toLocaleDateString(),
        order.paymentMethod,
        order.subtotal,
        order.discount,
        order.shipping,
        order.tax,
        order.total,
        order.status
      ];
      return row.join(',');
    })
  ];

  const csvContent = csvRows.join('\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = `eshopy_${title}_${dateStr}.csv`;
  triggerFileDownload(csvContent, filename, 'text/csv');
}

/**
 * Generates and downloads a CSV of the Product Catalog.
 */
export function downloadProductCatalog(products: Product[]) {
  const headers = ['Product ID', 'Name', 'Brand', 'Category', 'Price (INR)', 'Original Price (INR)', 'Current Stock', 'Rating'];
  
  const csvRows = [
    headers.join(','),
    ...products.map(prod => {
      const row = [
        prod.id,
        `"${prod.name.replace(/"/g, '""')}"`,
        prod.brand,
        prod.category,
        prod.price,
        prod.originalPrice,
        prod.stock,
        prod.rating
      ];
      return row.join(',');
    })
  ];

  const csvContent = csvRows.join('\n');
  const dateStr = new Date().toISOString().split('T')[0];
  const filename = `eshopy_catalog_${dateStr}.csv`;
  triggerFileDownload(csvContent, filename, 'text/csv');
}
