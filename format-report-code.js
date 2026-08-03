const kpis = $('Calculate KPIs').first().json;
const aiResponse = $input.first().json;
const summary = aiResponse?.candidates?.[0]?.content?.parts?.[0]?.text || 'AI summary unavailable this run.';

const palette = ['#378ADD', '#1D9E75', '#F2A93B', '#B968C7', '#D64545'];

const donutConfig = {
  type: 'doughnut',
  data: {
    labels: kpis.categoryBreakdown.map(c => c.name),
    datasets: [{ data: kpis.categoryBreakdown.map(c => c.value), backgroundColor: palette }]
  },
  options: { plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 10 } } } } }
};
const donutUrl = 'https://quickchart.io/chart?width=280&height=180&backgroundColor=white&c=' + encodeURIComponent(JSON.stringify(donutConfig));

const regionRows = kpis.regionBreakdown.map((r, i) => {
  const color = palette[i % palette.length];
  return '<tr>' +
    '<td style="padding:4px 8px 4px 0;font-size:12px;color:#555;white-space:nowrap">' + r.name + '</td>' +
    '<td style="width:100%;padding:4px 0"><div style="background:#eef0f4;border-radius:4px;height:8px;width:100%"><div style="background:' + color + ';border-radius:4px;height:8px;width:' + r.pct + '%"></div></div></td>' +
    '<td style="padding:4px 0 4px 8px;font-size:12px;color:#333;text-align:right;white-space:nowrap">$' + r.value.toLocaleString() + '</td>' +
  '</tr>';
}).join('');

const kpiCard = (icon, label, value, color) => (
  '<td width="25%" style="background:#ffffff;border-radius:10px;padding:16px 12px;text-align:left">' +
    '<div style="width:28px;height:28px;border-radius:8px;background:' + color + '22;color:' + color + ';font-size:15px;text-align:center;line-height:28px;margin-bottom:8px">' + icon + '</div>' +
    '<div style="font-size:10px;letter-spacing:0.5px;color:#9a9aa8;text-transform:uppercase">' + label + '</div>' +
    '<div style="font-size:19px;font-weight:700;color:#1a1a2e;margin-top:2px">' + value + '</div>' +
  '</td>'
);

const html = '<div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;background:#f4f5f8;padding:20px">' +
  '<div style="background:#1a1a2e;border-radius:12px 12px 0 0;padding:18px 22px">' +
    '<span style="color:#ffffff;font-size:18px;font-weight:600">Sales Analytics</span><br>' +
    '<span style="color:#9a9ab0;font-size:12px">Report generated ' + kpis.reportDate + '</span>' +
  '</div>' +
  '<table width="100%" cellpadding="0" cellspacing="6" style="background:#f4f5f8;padding:14px 16px 0"><tr>' +
    kpiCard('$', 'Total Sales', '$' + kpis.totalSales.toLocaleString(), '#378ADD') +
    kpiCard('%', 'Profit Margin', kpis.profitMarginPct + '%', '#1D9E75') +
    kpiCard('#', 'Orders', kpis.totalOrders, '#F2A93B') +
    kpiCard('~', 'Avg Order', '$' + kpis.avgOrderValue, '#B968C7') +
  '</tr></table>' +
  '<table width="100%" cellpadding="0" cellspacing="6" style="padding:0 16px"><tr>' +
    '<td width="55%" valign="top" style="background:#ffffff;border-radius:10px;padding:16px">' +
      '<div style="font-size:12px;font-weight:600;color:#555;margin-bottom:10px;text-transform:uppercase;letter-spacing:0.5px">Sales by Region</div>' +
      '<table width="100%" cellpadding="0" cellspacing="0">' + regionRows + '</table>' +
    '</td>' +
    '<td width="8"></td>' +
    '<td width="45%" valign="top" style="background:#ffffff;border-radius:10px;padding:16px;text-align:center">' +
      '<div style="font-size:12px;font-weight:600;color:#555;margin-bottom:10px;text-transform:uppercase;letter-spacing:0.5px;text-align:left">Sales by Category</div>' +
      '<img src="' + donutUrl + '" width="100%" alt="Category breakdown">' +
    '</td>' +
  '</tr></table>' +
  '<div style="background:#ffffff;border-radius:10px;padding:16px;margin:6px 16px 16px">' +
    '<div style="font-size:12px;font-weight:600;color:#555;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px">AI Executive Summary</div>' +
    '<div style="font-size:13px;line-height:1.6;color:#333">' + summary.replace(/\n/g, '<br>') + '</div>' +
  '</div>' +
'</div>';

return [{ json: { ...kpis, aiSummary: summary, emailHtml: html } }];