// Explaination:
// 1. $unwind the items array
// 2. $addFields to calculate revenue per item
// 3. $project needed fields
// 4. $group by store and month
// 5. $project to shape the final output
// 6. $sort by store and month

db.sales.aggregate([
  { $unwind: "$items" },
  {
    $addFields: {
      itemRevenue: { $multiply: ["$items.quantity", "$items.price"] },
    },
  },
  {
    $project: {
      store: 1,
      month: { $dateToString: { format: "%Y-%m", date: "$date" } },
      itemRevenue: 1,
      price: "$items.price",
    },
  },
  {
    $group: {
      _id: { store: "$store", month: "$month" },
      totalRevenue: { $sum: "$itemRevenue" },
      averagePrice: { $avg: "$price" },
    },
  },
  {
    $project: {
      _id: 0,
      store: "$_id.store",
      month: "$_id.month",
      totalRevenue: 1,
      averagePrice: 1,
    },
  },
  { $sort: { store: 1, month: 1 } },
]);
