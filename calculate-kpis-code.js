const rows = $input.all().map(item => item.json);

let totalSales = 0, totalProfit = 0, totalQty = 0, totalDiscount = 0;
const orderIds = new Set();
const byRegion = {}, byCategory = {}, bySubCategory = {};

for (const r of rows) {
  const sales = parseFloat(r.Sales) || 0;
  const profit = parseFloat(r.Profit) || 0;
  const qty = parseFloat(r.Quantity) || 0;
  const discount = parseFloat(r.Discount) || 0;

  totalSales += sales;
  totalProfit += profit;
  totalQty += qty;
  totalDiscount += discount;
  if (r['Order ID']) orderIds.add(r['Order ID']);

  if (r.Region) byRegion[r.Region] = (byRegion[r.Region] || 0) + sales;
  if (r.Category) byCategory[r.Category] = (byCategory[r.Category] || 0) + sales;
  if (r['Sub-Category']) bySubCategory[r['Sub-Category']] = (bySubCategory[r['Sub-Category']] || 0) + profit;
}

const sortDesc = obj => Object.entries(obj).sort((a, b) => b[1] - a[1]);
const round2 = n => Math.round(n * 100) / 100;

const regionRanked = sortDesc(byRegion);
const categoryRanked = sortDesc(byCategory);
const subSorted = sortDesc(bySubCategory);

const topRegion = regionRanked[0];
const topCategory = categoryRanked[0];
const bestSubCategory = subSorted[0];
const worstSubCategory = subSorted[subSorted.length - 1];

const profitMarginPct = totalSales > 0 ? round2((totalProfit / totalSales) * 100) : 0;
const avgOrderValue = orderIds.size > 0 ? round2(totalSales / orderIds.size) : 0;
const avgDiscountPct = rows.length > 0 ? round2((totalDiscount / rows.length) * 100) : 0;

const maxRegionSales = regionRanked.length ? regionRanked[0][1] : 1;

return [{
  json: {
    reportDate: new Date().toISOString().split('T')[0],
    totalSales: round2(totalSales),
    totalProfit: round2(totalProfit),
    profitMarginPct,
    totalOrders: orderIds.size,
    avgOrderValue,
    avgDiscountPct,
    topRegion: topRegion ? topRegion[0] : 'N/A',
    topRegionSales: topRegion ? round2(topRegion[1]) : 0,
    topCategory: topCategory ? topCategory[0] : 'N/A',
    topCategorySales: topCategory ? round2(topCategory[1]) : 0,
    bestSubCategory: bestSubCategory ? bestSubCategory[0] : 'N/A',
    bestSubCategoryProfit: bestSubCategory ? round2(bestSubCategory[1]) : 0,
    worstSubCategory: worstSubCategory ? worstSubCategory[0] : 'N/A',
    worstSubCategoryProfit: worstSubCategory ? round2(worstSubCategory[1]) : 0,
    regionBreakdown: regionRanked.slice(0, 5).map(([name, value]) => ({ name, value: round2(value), pct: Math.round((value / maxRegionSales) * 100) })),
    categoryBreakdown: categoryRanked.slice(0, 4).map(([name, value]) => ({ name, value: round2(value) }))
  }
}];