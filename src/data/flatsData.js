export const FLATS_INVENTORY = (() => {
  const towers = [
    { tower: 'Tower A', prefix: 'A', baseX: -9.5 },
    { tower: 'Tower B', prefix: 'B', baseX: 9.5 },
  ];

  const statuses = [
    ['Available', 'Sold Out'],
    ['Available', 'Reserved'],
    ['Reserved', 'Available'],
    ['Sold Out', 'Available'],
    ['Available', 'Sold Out'],
    ['Available', 'Available'],
  ];

  const units = [];
  towers.forEach(({ tower, prefix, baseX }, tIdx) => {
    for (let floor = 1; floor <= 6; floor += 1) {
      for (let wing = 1; wing <= 2; wing += 1) {
        const isThreeBhk = (floor + wing + tIdx) % 2 === 0;
        const unitNo = `${prefix}-${floor}0${wing}`;
        const status = statuses[(floor + tIdx) % statuses.length][wing - 1];
        const areaSqFt = isThreeBhk ? 1680 : 1240;
        const carpetSqFt = isThreeBhk ? 1295 : 940;
        const rate = 4400 + floor * 60;
        const totalLakhs = ((areaSqFt * rate) / 100000).toFixed(2);
        const facing = wing === 1 ? 'East' : 'North-East';

        units.push({
          unit_id: unitNo,
          unit_no: unitNo,
          tower,
          floor,
          wing: wing === 1 ? 'East Wing' : 'Park Wing',
          bhk: isThreeBhk ? '3 BHK' : '2 BHK',
          configType: isThreeBhk ? '3 BHK Grand Corner' : '2 BHK Sky Residence',
          dimensionsDisplay: isThreeBhk ? "42' × 40'" : "36' × 34'",
          frontageNum: isThreeBhk ? 42 : 36,
          depthNum: isThreeBhk ? 40 : 34,
          areaSqFtDisplay: `${areaSqFt.toLocaleString('en-IN')} sq ft`,
          carpetAreaDisplay: `${carpetSqFt.toLocaleString('en-IN')} sq ft carpet`,
          facing,
          rateDisplay: `₹ ${rate.toLocaleString('en-IN')}`,
          priceLakhsDisplay: `₹ ${totalLakhs} L`,
          totalPriceInr: `₹ ${(areaSqFt * rate).toLocaleString('en-IN')}`,
          status,
          rera_no: 'RAJ/P/2026/3124-P2',
          title_status: '100% Freehold Clear Title • RERA Registered',
          developer_name: 'Royal Greens Developers',
          x: baseX + (wing === 1 ? -2.9 : 2.9),
          y: 1.55 + (floor - 1) * 2.15,
          z: 0,
        });
      }
    }
  });

  return units;
})();
