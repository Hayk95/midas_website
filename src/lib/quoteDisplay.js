/** Turn stored form route fields (string or Places-like object) into display text. */
export function displayQuoteRouteField(val) {
  if (val == null || val === '') return '';
  if (typeof val === 'string' || typeof val === 'number') return String(val);
  if (typeof val === 'object') {
    const s =
      val.label ??
      val.description ??
      val.formatted_address ??
      (typeof val.address === 'string' ? val.address : null);
    if (s != null && s !== '') return String(s);
  }
  return '';
}

export function selectOrDisplay(val) {
  if (val == null) return '';
  if (typeof val === 'string' || typeof val === 'number') return String(val);
  if (typeof val === 'object' && val.label != null) return String(val.label);
  return displayQuoteRouteField(val);
}

function pickVehiclePart(x) {
  if (x == null) return '';
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  if (typeof x === 'object' && x.label != null) return String(x.label);
  return '';
}

export function vehicleSummaryLine(vehicles) {
  if (!vehicles?.length) return '—';
  const line = (v) => {
    const y = pickVehiclePart(v?.year);
    const m = pickVehiclePart(v?.make);
    const mod = pickVehiclePart(v?.model);
    return [y, m, mod].filter(Boolean).join(' ');
  };
  return vehicles.map(line).filter(Boolean).join(', ') || '—';
}

function fmtQuoteYmd(s) {
  if (!s || typeof s !== 'string') return '';
  const d = new Date(`${s}T12:00:00`);
  if (Number.isNaN(d.getTime())) return s;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

const CATEGORY_LABELS = {
  vehicles: 'Car',
  motorcycles: 'Motorcycle',
  boats: 'Boat',
  rvs: 'RV',
  atvs: 'ATV / powersports',
  heavy_equipment: 'Heavy equipment',
  parts: 'Parts',
  trailers: 'Trailer',
};

function availabilityLine(formData) {
  const fd = formData || {};
  const a = fd.availability;
  if (a === 'asap') return 'As soon as possible';
  if (a === 'within_7_days') return 'Within 7 days';
  if (a === 'specific_date' && fd.pickupDate) return fmtQuoteYmd(fd.pickupDate);
  if (a === 'unknown') return "I don't know yet";
  if (fd.pickupDate) return fmtQuoteYmd(fd.pickupDate);
  return '';
}

/**
 * Display label + detail line for quote cards (matches QuoteForm shipment categories).
 */
export function getQuoteShipmentInfo(formData, vehicles) {
  const fd = formData || {};
  const cat = fd.shipmentCategory;
  const d = fd.categoryDetails || {};

  if (!cat) {
    const vl = vehicleSummaryLine(vehicles || []);
    let det = vl !== '—' ? vl : '';
    const al = availabilityLine(fd);
    if (al) det = det ? `${det} · ${al}` : al;
    return {
      typeLabel: 'Vehicle',
      details: det,
      categoryKey: 'vehicles',
    };
  }

  const typeLabel = CATEGORY_LABELS[cat] || selectOrDisplay(fd.shipmentCategoryLabel) || cat;
  let details = '';

  switch (cat) {
    case 'vehicles': {
      const vehList = vehicles && vehicles.length > 0 ? vehicles : null;
      if (vehList) {
        details = vehList
          .map((v) => {
            const bits = [selectOrDisplay(v.year), selectOrDisplay(v.make), selectOrDisplay(v.model)].filter(Boolean);
            if (v.operable === true) bits.push('Operable');
            if (v.operable === false) bits.push('Non-running');
            if (v.enclosed) bits.push('Enclosed');
            return bits.join(' · ');
          })
          .filter(Boolean)
          .join(' | ');
      } else {
        const bits = [selectOrDisplay(d.year), selectOrDisplay(d.make), selectOrDisplay(d.model)].filter(Boolean);
        if (d.operable === true) bits.push('Operable');
        if (d.operable === false) bits.push('Non-running');
        if (d.enclosed) bits.push('Enclosed');
        details = bits.join(' · ');
      }
      break;
    }
    case 'motorcycles': {
      const bikeList = vehicles && vehicles.length > 0 ? vehicles : null;
      if (bikeList) {
        details = bikeList
          .map((v) => {
            const bits = [selectOrDisplay(v.year), selectOrDisplay(v.make), selectOrDisplay(v.model)].filter(Boolean);
            if (v.operable === true) bits.push('Operable');
            if (v.operable === false) bits.push('Non-running');
            if (v.enclosed) bits.push('Enclosed');
            return bits.join(' · ');
          })
          .filter(Boolean)
          .join(' | ');
      } else {
        const bits = [selectOrDisplay(d.year), selectOrDisplay(d.make), selectOrDisplay(d.model)].filter(Boolean);
        if (d.operable === true) bits.push('Operable');
        if (d.operable === false) bits.push('Non-running');
        if (d.enclosed) bits.push('Enclosed');
        details = bits.join(' · ');
      }
      break;
    }
    case 'boats':
      details = [selectOrDisplay(d.boatType), d.length ? `${d.length} ft` : '', d.weight ? `${d.weight} lbs` : '']
        .filter(Boolean)
        .join(' · ');
      break;
    case 'rvs':
      details = [selectOrDisplay(d.rvType), d.length ? `${d.length} ft` : '', d.weight ? `${d.weight} lbs` : '']
        .filter(Boolean)
        .join(' · ');
      break;
    case 'atvs':
      details = [selectOrDisplay(d.vehicleType), d.quantity ? `Qty ${d.quantity}` : '', d.description]
        .filter(Boolean)
        .join(' · ');
      break;
    case 'heavy_equipment':
      details = [selectOrDisplay(d.equipmentType), d.quantity ? `Qty ${d.quantity}` : '', d.weight ? `${d.weight} lbs` : '']
        .filter(Boolean)
        .join(' · ');
      break;
    case 'parts':
      details = [selectOrDisplay(d.handlingUnit), d.quantity ? `Qty ${d.quantity}` : '', d.weight ? `${d.weight} lbs` : '']
        .filter(Boolean)
        .join(' · ');
      break;
    case 'trailers':
      details = [selectOrDisplay(d.trailerType), d.length ? `${d.length} ft` : '', d.weight ? `${d.weight} lbs` : '']
        .filter(Boolean)
        .join(' · ');
      break;
    default:
      details = '';
  }

  const fallback = vehicleSummaryLine(vehicles || []);
  if (!details && fallback !== '—') details = fallback;

  const al = availabilityLine(fd);
  if (al) details = details ? `${details} · ${al}` : al;

  return { typeLabel, details, categoryKey: cat };
}

function optionalServicesLines(fd) {
  const o = fd.optionalServices;
  if (!o || typeof o !== 'object') return [];
  const labels = {
    liftgatePickup: 'Liftgate pickup',
    liftgateDelivery: 'Liftgate delivery',
    insidePickup: 'Inside pickup',
    insideDelivery: 'Inside delivery',
    deliveryAppointment: 'Delivery appointment',
  };
  return Object.entries(o)
    .filter(([, v]) => v)
    .map(([k]) => ({ label: labels[k] || k, value: 'Yes' }));
}

/**
 * Structured sections for profile / admin “full quote” views.
 * @returns {{ title: string, rows: { label: string, value: string }[] }[]}
 */
export function getQuoteFullDetailSections(formData, vehicles) {
  const fd = formData || {};
  const sections = [];
  const d = fd.categoryDetails || {};
  const cat = fd.shipmentCategory;

  const addSection = (title, rows) => {
    const ok = rows.filter((r) => r.value != null && String(r.value).trim() !== '');
    if (ok.length) sections.push({ title, rows: ok });
  };

  addSection('Contact', [
    { label: 'Full name', value: fd.fullName },
    { label: 'Email', value: fd.email },
    { label: 'Phone', value: fd.phone },
  ]);

  addSection('Route', [
    { label: 'Pickup', value: displayQuoteRouteField(fd.zipFrom) || displayQuoteRouteField(fd.from) },
    { label: 'Delivery', value: displayQuoteRouteField(fd.zipTo) || displayQuoteRouteField(fd.to) },
  ]);

  const timing = [];
  const a = fd.availability;
  if (a === 'asap') timing.push({ label: 'Pickup timing', value: 'As soon as possible' });
  else if (a === 'within_7_days') timing.push({ label: 'Pickup timing', value: 'Within 7 days' });
  else if (a === 'specific_date' && fd.pickupDate) {
    timing.push({ label: 'Pickup date', value: fmtQuoteYmd(fd.pickupDate) });
  } else if (a === 'unknown') timing.push({ label: 'Pickup timing', value: "I don't know yet" });
  else if (fd.pickupDate) timing.push({ label: 'Pickup date', value: fmtQuoteYmd(fd.pickupDate) });
  addSection('Schedule', timing);

  if (fd.guaranteed === 'yes' || fd.guaranteed === 'no') {
    addSection('Options', [{ label: 'Guaranteed', value: fd.guaranteed === 'yes' ? 'Yes' : 'No' }]);
  }

  const catLabel = selectOrDisplay(fd.shipmentCategoryLabel) || CATEGORY_LABELS[cat] || cat || '';
  addSection('Shipment', [{ label: 'Category', value: catLabel }]);

  if ((cat === 'vehicles' || cat === 'motorcycles') && vehicles?.length) {
    const sectionTitle = cat === 'motorcycles' ? 'Motorcycles' : 'Vehicles';
    const unit = cat === 'motorcycles' ? 'Motorcycle' : 'Vehicle';
    const rows = vehicles.map((v, i) => {
      const bits = [selectOrDisplay(v.year), selectOrDisplay(v.make), selectOrDisplay(v.model)].filter(Boolean);
      if (v.operable === true) bits.push('Operable');
      if (v.operable === false) bits.push('Non-running');
      if (v.enclosed) bits.push('Enclosed');
      return { label: `${unit} ${i + 1}`, value: bits.join(' · ') || '—' };
    });
    addSection(sectionTitle, rows);
  } else if (cat === 'vehicles' || cat === 'motorcycles') {
    const bits = [selectOrDisplay(d.year), selectOrDisplay(d.make), selectOrDisplay(d.model)].filter(Boolean);
    if (d.operable === true) bits.push('Operable');
    if (d.operable === false) bits.push('Non-running');
    if (d.enclosed) bits.push('Enclosed');
    addSection(cat === 'motorcycles' ? 'Motorcycle' : 'Vehicle', [
      { label: 'Details', value: bits.join(' · ') || '—' },
    ]);
  } else if (cat === 'boats') {
    addSection('Boat', [
      { label: 'Type', value: selectOrDisplay(d.boatType) },
      { label: 'Length (ft)', value: d.length != null ? String(d.length) : '' },
      { label: 'Weight (lbs)', value: d.weight != null ? String(d.weight) : '' },
      { label: 'On trailer', value: selectOrDisplay(d.onTrailer) },
    ]);
  } else if (cat === 'rvs') {
    addSection('RV', [
      { label: 'Type', value: selectOrDisplay(d.rvType) },
      { label: 'Length (ft)', value: d.length != null ? String(d.length) : '' },
      { label: 'Weight (lbs)', value: d.weight != null ? String(d.weight) : '' },
      { label: 'Can be driven', value: selectOrDisplay(d.canBeDriven) },
    ]);
  } else if (cat === 'atvs') {
    addSection('ATV / powersports', [
      { label: 'Vehicle type', value: selectOrDisplay(d.vehicleType) },
      { label: 'Quantity', value: d.quantity != null ? String(d.quantity) : '' },
      { label: 'Description', value: d.description ? String(d.description) : '' },
    ]);
  } else if (cat === 'heavy_equipment') {
    addSection('Heavy equipment', [
      { label: 'Equipment type', value: d.equipmentType ? String(d.equipmentType) : '' },
      { label: 'Quantity', value: d.quantity != null ? String(d.quantity) : '' },
      { label: 'Length (ft)', value: d.length != null ? String(d.length) : '' },
      { label: 'Weight (lbs)', value: d.weight != null ? String(d.weight) : '' },
      { label: 'On trailer', value: selectOrDisplay(d.onTrailer) },
    ]);
  } else if (cat === 'parts') {
    addSection('Parts', [
      { label: 'Handling unit', value: selectOrDisplay(d.handlingUnit) },
      { label: 'Quantity', value: d.quantity != null ? String(d.quantity) : '' },
      { label: 'Dimensions (L×W×H in)', value: [d.length, d.width, d.height].every((x) => x != null && x !== '') ? `${d.length}×${d.width}×${d.height}` : '' },
      { label: 'Weight (lbs)', value: d.weight != null ? String(d.weight) : '' },
      { label: 'Hazardous', value: d.hazardous ? 'Yes' : '' },
    ]);
  } else if (cat === 'trailers') {
    addSection('Trailer', [
      { label: 'Type', value: d.trailerType ? String(d.trailerType) : '' },
      { label: 'Length (ft)', value: d.length != null ? String(d.length) : '' },
      { label: 'Weight (lbs)', value: d.weight != null ? String(d.weight) : '' },
    ]);
  } else if (!cat && vehicles?.length) {
    const rows = vehicles.map((v, i) => ({
      label: `Vehicle ${i + 1}`,
      value: [pickVehiclePart(v.year), pickVehiclePart(v.make), pickVehiclePart(v.model)].filter(Boolean).join(' ') || '—',
    }));
    addSection('Vehicles', rows);
  }

  const svcRows = optionalServicesLines(fd);
  if (svcRows.length) addSection('Optional services', svcRows);

  return sections;
}
