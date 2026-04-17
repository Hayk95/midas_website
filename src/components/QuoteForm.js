'use client'
import React, { Suspense, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation';
import Select from "react-select";
import Header from "@/components/Header";
import LocationSearchInput from "@/components/UI/LocationSearchInput";
import SelectDate from "@/components/UI/SelectDate";
import PhoneInput from "@/components/UI/PhoneInput";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/hooks/index.jsx";
import { apiUrl } from '@/lib/api';
import { getRegionLabelForAbbr } from '@/data/usStates';

/** Split "First Last" for API register name / lastName */
function splitFullName(fullName) {
    const t = (fullName || '').trim();
    if (!t) return { name: '', lastName: '' };
    const i = t.indexOf(' ');
    if (i === -1) return { name: t, lastName: '' };
    return { name: t.slice(0, i).trim(), lastName: t.slice(i + 1).trim() };
}

// Theme-aware select styles
const getSelectStyles = (isDark) => ({
    control: (provided, state) => ({
        ...provided,
        minHeight: '46px',
        height: '46px',
        border: `1px solid ${state.isFocused ? 'rgba(99,102,241,0.45)' : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(99,102,241,0.12)'}`,
        borderRadius: '12px',
        boxShadow: state.isFocused ? '0 0 0 3px rgba(99,102,241,0.08)' : isDark ? 'none' : '0 2px 6px rgba(99,102,241,0.03)',
        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.6)',
        backdropFilter: 'blur(8px)',
        fontFamily: 'var(--font-inter), sans-serif',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        '&:hover': { borderColor: 'rgba(99,102,241,0.3)' },
    }),
    placeholder: (provided) => ({
        ...provided,
        color: isDark ? 'rgba(255,255,255,0.25)' : '#9090ae',
        fontSize: '13px',
    }),
    singleValue: (provided) => ({
        ...provided,
        color: isDark ? 'rgba(255,255,255,0.9)' : '#1a1a2e',
    }),
    input: (provided) => ({
        ...provided,
        color: isDark ? 'rgba(255,255,255,0.9)' : '#1a1a2e',
        margin: '0',
        padding: '0',
    }),
    valueContainer: (provided) => ({
        ...provided,
        padding: '0 14px',
        height: '46px',
    }),
    indicatorSeparator: () => ({ display: 'none' }),
    dropdownIndicator: (provided) => ({
        ...provided,
        color: isDark ? 'rgba(255,255,255,0.2)' : '#9090ae',
        '&:hover': { color: isDark ? 'rgba(255,255,255,0.4)' : '#6366f1' },
    }),
    menu: (provided) => ({
        ...provided,
        borderRadius: '14px',
        boxShadow: isDark ? '0 16px 48px rgba(0,0,0,0.5)' : '0 16px 48px rgba(99,102,241,0.1), 0 4px 12px rgba(99,102,241,0.04)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(99,102,241,0.08)'}`,
        backgroundColor: isDark ? '#141425' : '#ffffff',
        zIndex: 9999,
        overflow: 'hidden',
    }),
    menuPortal: (provided) => ({ ...provided, zIndex: 9999 }),
    menuList: (provided) => ({ ...provided, padding: '4px' }),
    option: (provided, state) => ({
        ...provided,
        borderRadius: '8px',
        padding: '10px 12px',
        fontSize: '13px',
        backgroundColor: state.isSelected ? '#6366f1' : state.isFocused ? 'rgba(99,102,241,0.08)' : 'transparent',
        color: state.isSelected ? '#fff' : isDark ? 'rgba(255,255,255,0.7)' : '#2d2d4a',
        cursor: 'pointer',
        '&:hover': { backgroundColor: state.isSelected ? '#6366f1' : 'rgba(99,102,241,0.08)' },
    }),
});

/* ==================== CONSTANTS ==================== */

const SHIPMENT_CATEGORIES = [
    {
        id: 'vehicles',
        label: 'Vehicles',
        desc: 'Cars, SUVs, pickups & electric vehicles',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 17H3v-6l2-5h9l4 5h1a2 2 0 012 2v4h-2"/>
                <circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
                <path d="M9 17h6"/>
            </svg>
        ),
    },
    {
        id: 'motorcycles',
        label: 'Motorcycles',
        desc: 'Sport bikes, cruisers & choppers',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/>
                <circle cx="15" cy="5" r="1"/>
                <path d="M12 17.5V14l-3-3 4-3 2 3h2"/>
            </svg>
        ),
    },
    {
        id: 'boats',
        label: 'Boats & Watercraft',
        desc: 'Powerboats, sailboats & personal watercraft',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/>
                <path d="M4 18l1-5h14l1 5"/>
                <path d="M12 4v9"/><path d="M12 4l5 5"/>
            </svg>
        ),
    },
    {
        id: 'rvs',
        label: 'Recreational Vehicles (RVs)',
        desc: 'Class A/B/C, travel trailers & fifth-wheels',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="5" width="16" height="10" rx="1"/>
                <path d="M18 10h2a2 2 0 012 2v3h-4"/>
                <circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
                <path d="M9 15h6"/>
            </svg>
        ),
    },
    {
        id: 'atvs',
        label: 'ATVs & Power Sports',
        desc: 'ATVs, UTVs & snowmobiles',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/>
                <path d="M8 17h8"/><path d="M7 14l2-5h6l2 5"/>
                <path d="M10 9V6h4v3"/>
            </svg>
        ),
    },
    {
        id: 'heavy_equipment',
        label: 'Heavy Equipment',
        desc: 'Commercial, farm & construction equipment',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="14" width="20" height="4" rx="1"/>
                <path d="M4 14V8a2 2 0 012-2h3l2 3h5"/>
                <path d="M16 9v5"/>
                <circle cx="6" cy="20" r="2"/><circle cx="18" cy="20" r="2"/>
            </svg>
        ),
    },
    {
        id: 'parts',
        label: 'Vehicle & Boat Parts',
        desc: 'Pallets, crates, boxes of parts',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
            </svg>
        ),
    },
    {
        id: 'trailers',
        label: 'Trailers & Other Vehicles',
        desc: 'Utility, enclosed, flatbed & specialty trailers',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="6" width="15" height="10" rx="1"/>
                <path d="M16 11h5l2 2v3h-7"/>
                <circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>
            </svg>
        ),
    },
];

const YEAR_OPTIONS = Array.from({ length: 2027 - 1900 + 1 }, (_, i) => {
    const y = 2027 - i;
    return { value: y.toString(), label: y.toString() };
});

const BOAT_TYPES = [
    { value: 'Powerboat', label: 'Powerboat' },
    { value: 'Sailboat', label: 'Sailboat' },
    { value: 'PWC', label: 'Personal Watercraft (PWC)' },
];

const RV_TYPES = [
    { value: 'Class A', label: 'Class A' },
    { value: 'Class B', label: 'Class B' },
    { value: 'Class C', label: 'Class C' },
    { value: 'Travel Trailer', label: 'Travel Trailer' },
    { value: 'Fifth-Wheel', label: 'Fifth-Wheel' },
    { value: 'Truck Camper', label: 'Truck Camper' },
];

const ATV_TYPES = [
    { value: 'ATV', label: 'ATV' },
    { value: 'UTV', label: 'UTV / Side-by-Side' },
    { value: 'Snowmobile', label: 'Snowmobile' },
];

const HANDLING_UNITS = [
    { value: 'Pallet', label: 'Pallet' },
    { value: 'Crate', label: 'Crate' },
    { value: 'Box', label: 'Box' },
    { value: 'Drum', label: 'Drum' },
    { value: 'Bundle', label: 'Bundle' },
    { value: 'Other', label: 'Other' },
];

const YES_NO = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
];

const AVAILABILITY_OPTIONS = [
    { value: 'asap', label: 'As soon as possible' },
    { value: 'within_7_days', label: 'Within 7 days' },
    { value: 'specific_date', label: 'On a particular date' },
    { value: 'unknown', label: "I don't know yet" },
];

const PICKUP_DATE_MIN_ADVANCE_HOURS = 24;

function getMinCalendarDayAfterHours(hours) {
    const minTime = Date.now() + hours * 60 * 60 * 1000;
    const t = new Date(minTime);
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
}

function isYmdAtLeastHoursAhead(ymd, hours) {
    if (!ymd || typeof ymd !== 'string') return false;
    const d = new Date(`${ymd}T12:00:00`);
    if (Number.isNaN(d.getTime())) return false;
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const minCal = getMinCalendarDayAfterHours(hours);
    return dayStart.getTime() >= minCal.getTime();
}

function digitsFromStoredPhone(p) {
    if (p == null || p === '') return '';
    const c = String(p).replace(/\D/g, '');
    if (c.length === 11 && c.startsWith('1')) return c.slice(1, 11);
    return c.slice(0, 10);
}

function createEmptyTransportRow() {
    const id =
        typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `transport-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    return {
        id,
        year: null,
        make: null,
        model: null,
        operable: false,
        enclosed: false,
    };
}

/* ==================== HELPERS ==================== */

const CheckItem = ({ label, desc, checked, onChange }) => (
    <label className={`qform__check-item ${checked ? 'qform__check-item--checked' : ''}`} onClick={onChange}>
        <div className="qform__check-box">
            {checked && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
            )}
        </div>
        <div className="qform__check-info">
            <span className="qform__check-text">{label}</span>
            {desc && <span className="qform__check-desc">{desc}</span>}
        </div>
    </label>
);

/* ==================== COMPONENT ==================== */

/**
 * @param {object} props
 * @param {boolean} [props.form] - Embedded “resource” layout (no duplicate header/footer shell)
 * @param {boolean} [props.showCategoryStep=true] - When false, skips step 1 and uses `defaultCategory`
 * @param {string} [props.defaultCategory='vehicles'] - Used when `showCategoryStep` is false (must match SHIPMENT_CATEGORIES id)
 */
const QuoteFormInner = ({ form, showCategoryStep = true, defaultCategory = 'vehicles' }) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { theme } = useTheme();
    const { user, getToken, signUpWithEmailPassword, loginWithEmailPassword } = useAuth();
    const isDark = theme === 'dark';
    const selectStyles = getSelectStyles(isDark);

    const initialCategory =
        !showCategoryStep && SHIPMENT_CATEGORIES.some((c) => c.id === defaultCategory)
            ? defaultCategory
            : !showCategoryStep
              ? 'vehicles'
              : null;

    /* ---- Steps ---- */
    const [step, setStep] = useState(showCategoryStep ? 1 : 2);
    const totalSteps = 3;
    const STEP_INTRO = [
        {
            title: 'What are you shipping?',
            subtitle: 'Choose a category so we ask the right questions next.',
            timeline: 'Choose what you’re moving',
        },
        {
            title: 'Shipment, route & timing',
            subtitle: 'Details about your load, pickup and delivery ZIPs, and when you need it.',
            timeline: 'Unit details & ZIP codes',
        },
        {
            title: 'Where should we reach you?',
            subtitle: 'We’ll send your quote and may call to confirm—often within 15 minutes.',
            timeline: 'Email & phone for your quote',
        },
    ];
    const [slideDir, setSlideDir] = useState('right');

    /* ---- Form State ---- */
    const [shipmentCategory, setShipmentCategory] = useState(initialCategory);
    const [categoryDetails, setCategoryDetails] = useState({});
    const [zipFrom, setZipFrom] = useState('');
    const [zipTo, setZipTo] = useState('');

    /** Deep link: /quote?state=TX&to=NY — pre-fill From / To regions */
    const stateQuery = searchParams.get('state');
    const toQuery = searchParams.get('to');
    useEffect(() => {
        if (stateQuery) {
            const region = getRegionLabelForAbbr(stateQuery);
            if (region?.label) setZipFrom(region.label);
        }
        if (toQuery) {
            const regionTo = getRegionLabelForAbbr(toQuery);
            if (regionTo?.label) setZipTo(regionTo.label);
        }
    }, [stateQuery, toQuery]);
    const [pickupDate, setPickupDate] = useState(null);
    /** react-select option from AVAILABILITY_OPTIONS */
    const [availability, setAvailability] = useState(null);
    const [contact, setContact] = useState({ fullName: '', email: '', phone: '' });
    /** Guest-only: create account while submitting quote (linked to same email) */
    const [accountPassword, setAccountPassword] = useState('');
    const [accountPasswordConfirm, setAccountPasswordConfirm] = useState('');

    /* ---- NHTSA data ---- */
    const [makes, setMakes] = useState([]);
    const [makesLoading, setMakesLoading] = useState(false);
    /** Cars or motorcycles: one row per unit */
    const [transportRows, setTransportRows] = useState([createEmptyTransportRow()]);
    /** NHTSA models per transport row id */
    const [transportModelsById, setTransportModelsById] = useState({});

    /* ---- UI ---- */
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    /** null = not loaded yet (show all); object = id → allowed */
    const [categoryVisibility, setCategoryVisibility] = useState(null);
    const [categoriesLoading, setCategoriesLoading] = useState(true);

    const visibleShipmentCategories = useMemo(() => {
        if (!categoryVisibility) return SHIPMENT_CATEGORIES;
        return SHIPMENT_CATEGORIES.filter((c) => categoryVisibility[c.id] !== false);
    }, [categoryVisibility]);

    useEffect(() => {
        const cid = typeof process.env.NEXT_PUBLIC_QUOTE_COMPANY_ID === 'string' && process.env.NEXT_PUBLIC_QUOTE_COMPANY_ID.trim()
            ? process.env.NEXT_PUBLIC_QUOTE_COMPANY_ID.trim()
            : '';
        const q = cid ? `?companyId=${encodeURIComponent(cid)}` : '';
        setCategoriesLoading(true);
        fetch(apiUrl(`/api/public/quote-form-categories${q}`))
            .then((r) => r.json())
            .then((data) => {
                if (data?.ok && data.categories && typeof data.categories === 'object') {
                    setCategoryVisibility(data.categories);
                }
            })
            .catch(() => setCategoryVisibility(null))
            .finally(() => setCategoriesLoading(false));
    }, []);

    useEffect(() => {
        if (!categoryVisibility || !shipmentCategory) return;
        if (categoryVisibility[shipmentCategory] === false) {
            setCategoryDetails({});
            setTransportRows([createEmptyTransportRow()]);
            setTransportModelsById({});
            setErrors({});
            if (showCategoryStep) {
                setShipmentCategory(null);
                setStep(1);
            } else {
                const nextId = SHIPMENT_CATEGORIES.find((c) => categoryVisibility[c.id] !== false)?.id;
                setShipmentCategory(nextId || null);
                setStep(2);
            }
        }
    }, [categoryVisibility, shipmentCategory, showCategoryStep]);

    /* Pre-fill contact from account; fields stay editable for this quote */
    useEffect(() => {
        if (!user?.uid) return;
        setContact((c) => ({
            fullName: (c.fullName && c.fullName.trim()) ? c.fullName : (user.displayName || ''),
            email: (c.email && c.email.trim()) ? c.email : (user.email || ''),
            phone:
                c.phone && String(c.phone).replace(/\D/g, '').length >= 10
                    ? c.phone
                    : digitsFromStoredPhone(user.phone),
        }));
    }, [user?.uid, user?.displayName, user?.email, user?.phone]);

    /* ---- Fetch makes from NHTSA ---- */
    useEffect(() => {
        if (shipmentCategory === 'vehicles' || shipmentCategory === 'motorcycles') {
            const apiType = shipmentCategory === 'vehicles' ? 'car' : 'motorcycle';
            setMakesLoading(true);
            fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/${apiType}?format=json`)
                .then(r => r.json())
                .then(d => setMakes(d.Results.map(m => ({ value: m.MakeName, label: m.MakeName }))))
                .catch(e => console.error('Error fetching makes:', e))
                .finally(() => setMakesLoading(false));
        } else {
            setMakes([]);
        }
    }, [shipmentCategory]);

    /* ---- Handlers ---- */
    const handleCategorySelect = (catId) => {
        setShipmentCategory(catId);
        setCategoryDetails({});
        setTransportRows([createEmptyTransportRow()]);
        setTransportModelsById({});
        setMakes([]);
        setSlideDir('right');
        setStep(2);
    };

    const setDetail = (field, value) => {
        setCategoryDetails(prev => ({ ...prev, [field]: value }));
    };

    const updateTransportRow = (rowId, patch) => {
        setTransportRows((rows) => rows.map((r) => (r.id === rowId ? { ...r, ...patch } : r)));
    };

    const handleTransportMakeChange = (rowId, option) => {
        updateTransportRow(rowId, { make: option, model: null });
        if (option) {
            fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/${encodeURIComponent(option.value)}?format=json`)
                .then((r) => r.json())
                .then((d) =>
                    setTransportModelsById((prev) => ({
                        ...prev,
                        [rowId]: d.Results.map((m) => ({ value: m.Model_Name, label: m.Model_Name })),
                    }))
                )
                .catch(() =>
                    setTransportModelsById((prev) => ({
                        ...prev,
                        [rowId]: [],
                    }))
                );
        } else {
            setTransportModelsById((prev) => {
                const next = { ...prev };
                delete next[rowId];
                return next;
            });
        }
    };

    const addTransportRow = () => setTransportRows((rows) => [...rows, createEmptyTransportRow()]);

    const removeTransportRow = (rowId) => {
        setTransportRows((rows) => (rows.length <= 1 ? rows : rows.filter((r) => r.id !== rowId)));
        setTransportModelsById((prev) => {
            const next = { ...prev };
            delete next[rowId];
            return next;
        });
    };

    const setContactField = (field, value) => setContact(prev => ({ ...prev, [field]: value }));

    /* ---- Validation ---- */
    const validateStep = (s) => {
        let e = {};
        if (s === 1) {
            if (showCategoryStep) {
                if (visibleShipmentCategories.length === 0) {
                    e.shipmentCategory = 'No shipment categories are available online right now.';
                } else if (!shipmentCategory) e.shipmentCategory = 'Select a shipment category';
            } else if (!shipmentCategory) {
                e.shipmentCategory = 'Shipment category is required';
            }
        } else if (s === 2) {
            const d = categoryDetails;
            switch (shipmentCategory) {
                case 'vehicles':
                case 'motorcycles': {
                    const unit = shipmentCategory === 'motorcycles' ? 'motorcycle' : 'vehicle';
                    const incomplete = transportRows.some((r) => !r.year || !r.make || !r.model);
                    if (!transportRows.length) e.vehiclesList = `Add at least one ${unit}`;
                    else if (incomplete) e.vehiclesList = `Each ${unit} needs year, make, and model`;
                    break;
                }
                case 'boats':
                    if (!d.boatType) e.boatType = 'Required';
                    if (!d.length) e.length = 'Required';
                    if (!d.weight) e.weight = 'Required';
                    if (!d.onTrailer) e.onTrailer = 'Required';
                    break;
                case 'rvs':
                    if (!d.rvType) e.rvType = 'Required';
                    if (!d.length) e.length = 'Required';
                    if (!d.weight) e.weight = 'Required';
                    if (!d.canBeDriven) e.canBeDriven = 'Required';
                    break;
                case 'atvs':
                    if (!d.quantity) e.quantity = 'Required';
                    if (!d.vehicleType) e.vehicleType = 'Required';
                    break;
                case 'heavy_equipment':
                    if (!d.equipmentType) e.equipmentType = 'Required';
                    if (!d.quantity) e.quantity = 'Required';
                    if (!d.length) e.length = 'Required';
                    if (!d.weight) e.weight = 'Required';
                    if (!d.onTrailer) e.onTrailer = 'Required';
                    break;
                case 'parts':
                    if (!d.handlingUnit) e.handlingUnit = 'Required';
                    if (!d.length) e.length = 'Required';
                    if (!d.width) e.width = 'Required';
                    if (!d.height) e.height = 'Required';
                    if (!d.weight) e.weight = 'Required';
                    if (!d.quantity) e.quantity = 'Required';
                    break;
                case 'trailers':
                    if (!d.trailerType) e.trailerType = 'Required';
                    if (!d.length) e.length = 'Required';
                    if (!d.weight) e.weight = 'Required';
                    break;
            }
            if (!zipFrom) e.zipFrom = 'Pickup location is required';
            if (!zipTo) e.zipTo = 'Destination is required';
            if (!availability) e.availability = 'Please select when you need pickup';
            if (availability?.value === 'specific_date') {
                if (!pickupDate) e.pickupDate = 'Please choose a date';
                else if (!isYmdAtLeastHoursAhead(pickupDate, PICKUP_DATE_MIN_ADVANCE_HOURS)) {
                    e.pickupDate = `Pick a date at least ${PICKUP_DATE_MIN_ADVANCE_HOURS} hours from now`;
                }
            }
        } else if (s === 3) {
            if (!contact.fullName.trim()) e.fullName = 'Full name is required';
            if (!contact.email || !/\S+@\S+\.\S+/.test(contact.email)) e.email = 'Valid email is required';
            if (!contact.phone || !/^[0-9]{10}$/.test(contact.phone)) e.phone = 'Valid 10-digit US phone';
            if (!user?.uid) {
                if (!accountPassword || accountPassword.length < 6) {
                    e.accountPassword = 'Password must be at least 6 characters';
                }
                if (accountPassword !== accountPasswordConfirm) {
                    e.accountPasswordConfirm = 'Passwords do not match';
                }
            }
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ---- Navigation ---- */
    const goNext = () => { if (validateStep(step)) { setSlideDir('right'); setStep(s => Math.min(s + 1, totalSteps)); } };
    const minStep = showCategoryStep ? 1 : 2;
    const goBack = () => { setErrors({}); setSlideDir('left'); setStep(s => Math.max(s - 1, minStep)); };

    const clearForm = () => {
        setCategoryDetails({});
        setTransportRows([createEmptyTransportRow()]);
        setTransportModelsById({});
        setZipFrom('');
        setZipTo('');
        setPickupDate(null);
        setAvailability(null);
        setContact(
            user?.uid
                ? {
                      fullName: user.displayName || '',
                      email: user.email || '',
                      phone: digitsFromStoredPhone(user.phone),
                  }
                : { fullName: '', email: '', phone: '' }
        );
        setAccountPassword('');
        setAccountPasswordConfirm('');
        setErrors({});
        setStep(showCategoryStep ? 1 : 2);
        if (!showCategoryStep) {
            const id = SHIPMENT_CATEGORIES.some((c) => c.id === defaultCategory) ? defaultCategory : 'vehicles';
            setShipmentCategory(id);
        } else {
            setShipmentCategory(null);
        }
    };

    /* ---- Submit ---- */
    const handleSubmit = async () => {
        const startStep = showCategoryStep ? 1 : 2;
        for (let s = startStep; s <= totalSteps; s++) {
            if (!validateStep(s)) { setStep(s); return; }
        }
        setSubmitting(true);

        const categoryLabel = SHIPMENT_CATEGORIES.find(c => c.id === shipmentCategory)?.label || shipmentCategory;

        const vehiclesPayload =
            shipmentCategory === 'vehicles' || shipmentCategory === 'motorcycles'
                ? transportRows.map((r) => ({
                      year: r.year,
                      make: r.make,
                      model: r.model,
                      operable: !!r.operable,
                      enclosed: !!r.enclosed,
                  }))
                : [];

        const categoryDetailsForSubmit =
            (shipmentCategory === 'vehicles' || shipmentCategory === 'motorcycles') && transportRows[0]
                ? {
                      year: transportRows[0].year,
                      make: transportRows[0].make,
                      model: transportRows[0].model,
                      operable: !!transportRows[0].operable,
                      enclosed: !!transportRows[0].enclosed,
                  }
                : categoryDetails;

        const finalFormData = {
            shipmentCategory,
            shipmentCategoryLabel: categoryLabel,
            categoryDetails: categoryDetailsForSubmit,
            zipFrom,
            zipTo,
            from: zipFrom,
            to: zipTo,
            availability: availability?.value ?? null,
            pickupDate: availability?.value === 'specific_date' ? pickupDate : null,
            fullName: contact.fullName,
            email: contact.email,
            phone: contact.phone,
        };

        try {
            let token = typeof getToken === 'function' ? getToken() : null;

            if (!user?.uid) {
                const email = (contact.email || '').trim().toLowerCase();
                const { name, lastName } = splitFullName(contact.fullName);
                try {
                    await signUpWithEmailPassword(email, accountPassword, {
                        name,
                        lastName,
                        phone: contact.phone,
                    });
                } catch (regErr) {
                    const msg = String(regErr?.message || '');
                    if (msg.includes('already exists')) {
                        try {
                            await loginWithEmailPassword(email, accountPassword);
                        } catch {
                            alert(
                                'An account with this email already exists. Use the correct password, or sign in at the Sign in page and submit your quote again.'
                            );
                            setSubmitting(false);
                            return;
                        }
                    } else {
                        alert(msg || 'Could not create your account. Please try again.');
                        setSubmitting(false);
                        return;
                    }
                }
                token = typeof getToken === 'function' ? getToken() : null;
                if (!token) {
                    alert('Could not sign you in. Please try again.');
                    setSubmitting(false);
                    return;
                }
            }

            const headers = { 'Content-Type': 'application/json' };
            if (token) headers.Authorization = `Bearer ${token}`;
            const quoteRes = await fetch(apiUrl('/api/quotes'), {
                method: 'POST',
                headers,
                body: JSON.stringify({ formData: finalFormData, vehicles: vehiclesPayload }),
            });
            const quoteData = await quoteRes.json();
            if (!quoteRes.ok) {
                alert(quoteData?.error || 'Could not submit your quote. Please try again or contact us.');
                return;
            }
            const quoteId = quoteData?.quoteId;

            // 2. External API (secondary)
            try {
                await fetch('https://api.midaswaylogistics.com/send-quote', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ formData: finalFormData, vehicles: vehiclesPayload, shipmentCategory }),
                });
            } catch (extErr) {
                console.warn('External API call failed:', extErr);
            }

            // 3. Telegram notification
            if (quoteId) {
                try {
                    await fetch(apiUrl('/api/quotes/send-telegram'), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            quoteId,
                            formData: finalFormData,
                            vehicles: vehiclesPayload,
                            shipmentCategory,
                            userEmail: user?.email || contact.email,
                        }),
                    });
                } catch (tgErr) {
                    console.warn('Telegram notification failed:', tgErr);
                }
            }

            clearForm();
            router.push('/profile');
        } catch (err) {
            console.error(err);
            alert('Error sending quote. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    /* ---- Select menu portal ---- */
    const menuPortal = typeof document !== 'undefined' ? document.body : null;

    /* ==================== CATEGORY FIELD RENDERERS ==================== */

    const renderTransportFields = () => {
        const isMotorcycle = shipmentCategory === 'motorcycles';
        const unitTitle = isMotorcycle ? 'Motorcycle' : 'Vehicle';
        const addLabel = isMotorcycle ? '+ Add another motorcycle' : '+ Add another vehicle';
        return (
            <>
                {makesLoading && (
                    <div className="qform__loading"><div className="qform__spinner" /><span>Loading makes...</span></div>
                )}
                {errors.vehiclesList && (
                    <span className="qform__error" style={{ display: 'block', marginBottom: 12 }}>
                        {errors.vehiclesList}
                    </span>
                )}
                {transportRows.map((row, idx) => (
                    <div key={row.id} className="qform__car-block">
                        <div className="qform__car-head">
                            <span className="qform__car-title">
                                {unitTitle} {idx + 1}
                            </span>
                            {transportRows.length > 1 && (
                                <button type="button" className="qform__car-remove" onClick={() => removeTransportRow(row.id)}>
                                    Remove
                                </button>
                            )}
                        </div>
                        <div className="qform__grid qform__grid--3">
                            <div className="location-search">
                                <label>Year</label>
                                <Select
                                    options={YEAR_OPTIONS}
                                    placeholder="Year"
                                    value={row.year || null}
                                    onChange={(v) => updateTransportRow(row.id, { year: v })}
                                    styles={selectStyles}
                                    menuPortalTarget={menuPortal}
                                    menuPosition="fixed"
                                />
                            </div>
                            <div className="location-search">
                                <label>Make</label>
                                <Select
                                    options={makes}
                                    placeholder="Make"
                                    value={row.make || null}
                                    onChange={(opt) => handleTransportMakeChange(row.id, opt)}
                                    styles={selectStyles}
                                    isLoading={makesLoading}
                                    menuPortalTarget={menuPortal}
                                    menuPosition="fixed"
                                />
                            </div>
                            <div className="location-search">
                                <label>Model</label>
                                <Select
                                    options={transportModelsById[row.id] || []}
                                    placeholder={row.make ? 'Model' : 'Pick make first'}
                                    value={row.model || null}
                                    onChange={(v) => updateTransportRow(row.id, { model: v })}
                                    isDisabled={!row.make}
                                    styles={selectStyles}
                                    menuPortalTarget={menuPortal}
                                    menuPosition="fixed"
                                />
                            </div>
                        </div>
                        <div className="qform__check-group">
                            <CheckItem
                                label="Operable"
                                checked={!!row.operable}
                                onChange={() => updateTransportRow(row.id, { operable: !row.operable })}
                            />
                            <CheckItem
                                label="Enclosed transport"
                                desc="Ship in an enclosed trailer"
                                checked={!!row.enclosed}
                                onChange={() => updateTransportRow(row.id, { enclosed: !row.enclosed })}
                            />
                        </div>
                    </div>
                ))}
                <button type="button" className="qform__add-car" onClick={addTransportRow}>
                    {addLabel}
                </button>
            </>
        );
    };

    const renderBoatFields = () => (
        <>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>Boat Type</label>
                    <Select options={BOAT_TYPES} placeholder="Select type" value={categoryDetails.boatType || null} onChange={v => setDetail('boatType', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.boatType && <span className="qform__error">{errors.boatType}</span>}
                </div>
                <div className="location-search">
                    <label>On Trailer?</label>
                    <Select options={YES_NO} placeholder="Yes / No" value={categoryDetails.onTrailer || null} onChange={v => setDetail('onTrailer', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.onTrailer && <span className="qform__error">{errors.onTrailer}</span>}
                </div>
            </div>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>Length (ft)</label>
                    <input type="number" min="0" placeholder="e.g. 24" value={categoryDetails.length || ''} onChange={e => setDetail('length', e.target.value)} />
                    {errors.length && <span className="qform__error">{errors.length}</span>}
                </div>
                <div className="location-search">
                    <label>Weight (lbs)</label>
                    <input type="number" min="0" placeholder="e.g. 5000" value={categoryDetails.weight || ''} onChange={e => setDetail('weight', e.target.value)} />
                    {errors.weight && <span className="qform__error">{errors.weight}</span>}
                </div>
            </div>
        </>
    );

    const renderRVFields = () => (
        <>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>RV Type</label>
                    <Select options={RV_TYPES} placeholder="Select type" value={categoryDetails.rvType || null} onChange={v => setDetail('rvType', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.rvType && <span className="qform__error">{errors.rvType}</span>}
                </div>
                <div className="location-search">
                    <label>Can Be Driven?</label>
                    <Select options={YES_NO} placeholder="Yes / No" value={categoryDetails.canBeDriven || null} onChange={v => setDetail('canBeDriven', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.canBeDriven && <span className="qform__error">{errors.canBeDriven}</span>}
                </div>
            </div>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>Length (ft)</label>
                    <input type="number" min="0" placeholder="e.g. 32" value={categoryDetails.length || ''} onChange={e => setDetail('length', e.target.value)} />
                    {errors.length && <span className="qform__error">{errors.length}</span>}
                </div>
                <div className="location-search">
                    <label>Weight (lbs)</label>
                    <input type="number" min="0" placeholder="e.g. 12000" value={categoryDetails.weight || ''} onChange={e => setDetail('weight', e.target.value)} />
                    {errors.weight && <span className="qform__error">{errors.weight}</span>}
                </div>
            </div>
        </>
    );

    const renderATVFields = () => (
        <>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>Vehicle Type</label>
                    <Select options={ATV_TYPES} placeholder="Select type" value={categoryDetails.vehicleType || null} onChange={v => setDetail('vehicleType', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.vehicleType && <span className="qform__error">{errors.vehicleType}</span>}
                </div>
                <div className="location-search">
                    <label>Quantity</label>
                    <input type="number" min="1" placeholder="1" value={categoryDetails.quantity || ''} onChange={e => setDetail('quantity', e.target.value)} />
                    {errors.quantity && <span className="qform__error">{errors.quantity}</span>}
                </div>
            </div>
            <div className="location-search" style={{ marginTop: 4 }}>
                <label>Description (optional)</label>
                <textarea
                    className="qform__textarea"
                    placeholder="Any additional details about the vehicle(s)..."
                    rows={3}
                    value={categoryDetails.description || ''}
                    onChange={e => setDetail('description', e.target.value)}
                />
            </div>
        </>
    );

    const renderHeavyEquipmentFields = () => (
        <>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>Equipment Type</label>
                    <input type="text" placeholder="e.g. Excavator, Forklift" value={categoryDetails.equipmentType || ''} onChange={e => setDetail('equipmentType', e.target.value)} />
                    {errors.equipmentType && <span className="qform__error">{errors.equipmentType}</span>}
                </div>
                <div className="location-search">
                    <label>Quantity</label>
                    <input type="number" min="1" placeholder="1" value={categoryDetails.quantity || ''} onChange={e => setDetail('quantity', e.target.value)} />
                    {errors.quantity && <span className="qform__error">{errors.quantity}</span>}
                </div>
            </div>
            <div className="qform__grid qform__grid--3">
                <div className="location-search">
                    <label>Length (ft)</label>
                    <input type="number" min="0" placeholder="e.g. 20" value={categoryDetails.length || ''} onChange={e => setDetail('length', e.target.value)} />
                    {errors.length && <span className="qform__error">{errors.length}</span>}
                </div>
                <div className="location-search">
                    <label>Weight (lbs)</label>
                    <input type="number" min="0" placeholder="e.g. 15000" value={categoryDetails.weight || ''} onChange={e => setDetail('weight', e.target.value)} />
                    {errors.weight && <span className="qform__error">{errors.weight}</span>}
                </div>
                <div className="location-search">
                    <label>On Trailer?</label>
                    <Select options={YES_NO} placeholder="Yes / No" value={categoryDetails.onTrailer || null} onChange={v => setDetail('onTrailer', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.onTrailer && <span className="qform__error">{errors.onTrailer}</span>}
                </div>
            </div>
        </>
    );

    const renderPartsFields = () => (
        <>
            <div className="qform__grid qform__grid--2">
                <div className="location-search">
                    <label>Handling Unit</label>
                    <Select options={HANDLING_UNITS} placeholder="Select unit" value={categoryDetails.handlingUnit || null} onChange={v => setDetail('handlingUnit', v)} styles={selectStyles} menuPortalTarget={menuPortal} menuPosition="fixed" />
                    {errors.handlingUnit && <span className="qform__error">{errors.handlingUnit}</span>}
                </div>
                <div className="location-search">
                    <label>Quantity</label>
                    <input type="number" min="1" placeholder="1" value={categoryDetails.quantity || ''} onChange={e => setDetail('quantity', e.target.value)} />
                    {errors.quantity && <span className="qform__error">{errors.quantity}</span>}
                </div>
            </div>
            <div className="qform__grid qform__grid--4">
                <div className="location-search">
                    <label>Length (in)</label>
                    <input type="number" min="0" placeholder="0" value={categoryDetails.length || ''} onChange={e => setDetail('length', e.target.value)} />
                    {errors.length && <span className="qform__error">{errors.length}</span>}
                </div>
                <div className="location-search">
                    <label>Width (in)</label>
                    <input type="number" min="0" placeholder="0" value={categoryDetails.width || ''} onChange={e => setDetail('width', e.target.value)} />
                    {errors.width && <span className="qform__error">{errors.width}</span>}
                </div>
                <div className="location-search">
                    <label>Height (in)</label>
                    <input type="number" min="0" placeholder="0" value={categoryDetails.height || ''} onChange={e => setDetail('height', e.target.value)} />
                    {errors.height && <span className="qform__error">{errors.height}</span>}
                </div>
                <div className="location-search">
                    <label>Weight (lbs)</label>
                    <input type="number" min="0" placeholder="0" value={categoryDetails.weight || ''} onChange={e => setDetail('weight', e.target.value)} />
                    {errors.weight && <span className="qform__error">{errors.weight}</span>}
                </div>
            </div>
            <div className="qform__check-group">
                <CheckItem label="Hazardous (Hazmat)" desc="Contains hazardous materials" checked={!!categoryDetails.hazardous} onChange={() => setDetail('hazardous', !categoryDetails.hazardous)} />
            </div>
        </>
    );

    const renderTrailerFields = () => (
        <>
            <div className="location-search">
                <label>Trailer Type</label>
                <input type="text" placeholder="e.g. Flatbed, Enclosed, Utility" value={categoryDetails.trailerType || ''} onChange={e => setDetail('trailerType', e.target.value)} />
                {errors.trailerType && <span className="qform__error">{errors.trailerType}</span>}
            </div>
            <div className="qform__grid qform__grid--2" style={{ marginTop: 4 }}>
                <div className="location-search">
                    <label>Length (ft)</label>
                    <input type="number" min="0" placeholder="e.g. 20" value={categoryDetails.length || ''} onChange={e => setDetail('length', e.target.value)} />
                    {errors.length && <span className="qform__error">{errors.length}</span>}
                </div>
                <div className="location-search">
                    <label>Weight (lbs)</label>
                    <input type="number" min="0" placeholder="e.g. 3000" value={categoryDetails.weight || ''} onChange={e => setDetail('weight', e.target.value)} />
                    {errors.weight && <span className="qform__error">{errors.weight}</span>}
                </div>
            </div>
        </>
    );

    const renderCategoryFields = () => {
        switch (shipmentCategory) {
            case 'vehicles':
            case 'motorcycles':
                return renderTransportFields();
            case 'boats': return renderBoatFields();
            case 'rvs': return renderRVFields();
            case 'atvs': return renderATVFields();
            case 'heavy_equipment': return renderHeavyEquipmentFields();
            case 'parts': return renderPartsFields();
            case 'trailers': return renderTrailerFields();
            default: return <p className="qform__body-desc">Please go back and select a category first.</p>;
        }
    };

    const selectedCategoryLabel = SHIPMENT_CATEGORIES.find(c => c.id === shipmentCategory)?.label || 'Shipment';

    /* ==================== RENDER ==================== */
    return (
        <>
            <div className={form ? 'qform__wrap qform__wrap--rsc' : 'content'} style={{ minHeight: !form ? '85vh' : undefined }}>
                {!form && (
                    <div style={{ paddingTop: 100 }}>
                        <Header />
                    </div>
                )}

                <div className={`qform ${form ? 'qform--rsc' : ''}`}>
                    <div className="qform__shell qform__shell--solo">
                        <div className="qform__main">
                            <div className="qform__surface">
                                <header className="qform__surface-head">
                                    <h2 className="qform__surface-title">
                                        {categoriesLoading ? 'Loading…' : STEP_INTRO[step - 1].title}
                                    </h2>
                                    <p className="qform__surface-sub">
                                        {categoriesLoading ? 'Preparing your quote form.' : STEP_INTRO[step - 1].subtitle}
                                    </p>
                                </header>

                                <div className="qform__surface-inner">
                    {categoriesLoading && (
                        <div className="qform__loading qform__loading--panel" role="status" aria-live="polite">
                            <div className="qform__spinner" />
                            <span>Loading quote options…</span>
                        </div>
                    )}
                    {/* ---- Step 1: Shipment Category ---- */}
                    {!categoriesLoading && showCategoryStep && step === 1 && (
                        <div className={`qform__body qform__slide qform__slide--${slideDir}`} key="step1">
                            {visibleShipmentCategories.length === 0 ? (
                                <p className="qform__body-desc" style={{ textAlign: 'center', marginTop: 16 }}>
                                    Online quotes are not available for these categories at the moment. Please contact us and we will help you directly.
                                </p>
                            ) : (
                            <div className="qform__types qform__types--grid">
                                {visibleShipmentCategories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        className={`qform__type-card ${shipmentCategory === cat.id ? 'qform__type-card--active' : ''}`}
                                        onClick={() => handleCategorySelect(cat.id)}
                                    >
                                        <div className="qform__type-icon">{cat.icon}</div>
                                        <div className="qform__type-info">
                                            <span className="qform__type-label">{cat.label}</span>
                                            <span className="qform__type-desc">{cat.desc}</span>
                                        </div>
                                        <div className="qform__type-check">
                                            {shipmentCategory === cat.id && (
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                            )}
                            {errors.shipmentCategory && <span className="qform__error" style={{ textAlign: 'center', display: 'block', marginTop: 8 }}>{errors.shipmentCategory}</span>}
                        </div>
                    )}

                    {/* ---- Step 2: Shipment + pickup (all in one) ---- */}
                    {!categoriesLoading && step === 2 && (
                        <div className={`qform__body qform__slide qform__slide--${slideDir}`} key="step2">
                            <p className="qform__step-context">You’re quoting <strong>{selectedCategoryLabel.toLowerCase()}</strong>.</p>
                            {renderCategoryFields()}
                            <div className="qform__section qform__merged-services">
                                <h3 className="qform__subheading">Pickup &amp; delivery</h3>
                                <p className="qform__body-desc qform__body-desc--tight">Origin, destination, and when you need the vehicle picked up</p>
                                <div className="qform__grid qform__grid--2">
                                    <LocationSearchInput
                                        inputId="quote-zip-from"
                                        title="From"
                                        value={zipFrom}
                                        onChange={(val) => setZipFrom(val)}
                                        errors={errors.zipFrom}
                                    />
                                    <LocationSearchInput
                                        inputId="quote-zip-to"
                                        title="To"
                                        value={zipTo}
                                        onChange={(val) => setZipTo(val)}
                                        errors={errors.zipTo}
                                    />
                                </div>
                                <div
                                    className={`qform__grid qform__pickup-when ${availability?.value === 'specific_date' ? 'qform__grid--2' : 'qform__grid--1'}`}
                                    style={{ marginTop: 16 }}
                                >
                                    <div className="location-search">
                                        <label>When do you need pickup?</label>
                                        <Select
                                            options={AVAILABILITY_OPTIONS}
                                            placeholder="Select an option"
                                            value={availability}
                                            onChange={(opt) => {
                                                setAvailability(opt);
                                                if (opt?.value !== 'specific_date') setPickupDate(null);
                                            }}
                                            styles={selectStyles}
                                            menuPortalTarget={menuPortal}
                                            menuPosition="fixed"
                                        />
                                        {errors.availability && <span className="qform__error">{errors.availability}</span>}
                                    </div>
                                    {availability?.value === 'specific_date' && (
                                        <div className="qform__pickup-date-cell">
                                            <SelectDate
                                                inputId="quote-date-specific"
                                                title="Pickup date"
                                                placeholder="MM/DD/YYYY"
                                                value={pickupDate}
                                                onChange={(val) => setPickupDate(val)}
                                                errors={errors.pickupDate}
                                                minimumAdvanceHours={PICKUP_DATE_MIN_ADVANCE_HOURS}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ---- Step 3: Contact Info ---- */}
                    {!categoriesLoading && step === 3 && (
                        <div className={`qform__body qform__slide qform__slide--${slideDir}`} key="step3">
                            {user?.uid && (
                                <p className="qform__account-hint">
                                    You’re signed in — we filled your profile details below. Change anything you need for this quote.
                                </p>
                            )}
                            {!user?.uid && (
                                <p className="qform__account-hint">
                                    Create a password to register and link this quote to your account. You’ll be taken to your profile after we receive it.
                                </p>
                            )}
                            <div className="qform__grid qform__grid--1">
                                <div className="location-search">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={contact.fullName}
                                        onChange={e => setContactField('fullName', e.target.value)}
                                    />
                                    {errors.fullName && <span className="qform__error">{errors.fullName}</span>}
                                </div>
                            </div>
                            <div className="qform__grid qform__grid--2" style={{ marginTop: 4 }}>
                                <div className="location-search">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        placeholder="your.email@example.com"
                                        value={contact.email}
                                        onChange={e => setContactField('email', e.target.value)}
                                    />
                                    {errors.email && <span className="qform__error">{errors.email}</span>}
                                </div>
                                <PhoneInput
                                    title="Phone"
                                    value={contact.phone}
                                    onChange={val => setContactField('phone', val)}
                                    errors={errors.phone}
                                />
                            </div>
                            {!user?.uid && (
                                <div className="qform__grid qform__grid--2" style={{ marginTop: 4 }}>
                                    <div className="location-search">
                                        <label>Password</label>
                                        <input
                                            type="password"
                                            autoComplete="new-password"
                                            placeholder="At least 6 characters"
                                            value={accountPassword}
                                            onChange={(e) => setAccountPassword(e.target.value)}
                                        />
                                        {errors.accountPassword && (
                                            <span className="qform__error">{errors.accountPassword}</span>
                                        )}
                                    </div>
                                    <div className="location-search">
                                        <label>Confirm password</label>
                                        <input
                                            type="password"
                                            autoComplete="new-password"
                                            placeholder="Re-enter password"
                                            value={accountPasswordConfirm}
                                            onChange={(e) => setAccountPasswordConfirm(e.target.value)}
                                        />
                                        {errors.accountPasswordConfirm && (
                                            <span className="qform__error">{errors.accountPasswordConfirm}</span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                                </div>

                                <footer className="qform__surface-foot">
                                    {!categoriesLoading && (
                                    <div className="qform__nav">
                                        {step > minStep && (
                                            <button className="qform__nav-back" type="button" onClick={goBack}>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="19 12 5 12" /><polyline points="12 19 5 12 12 5" /></svg>
                                                Back
                                            </button>
                                        )}
                                        <div className="qform__nav-spacer" />
                                        {step < totalSteps ? (
                                            showCategoryStep && step === 1 ? null : (
                                                <button className="qform__nav-next" type="button" onClick={goNext}>
                                                    Continue
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                                                </button>
                                            )
                                        ) : (
                                            <button className="qform__btn" type="button" onClick={handleSubmit} disabled={submitting}>
                                                {submitting ? (
                                                    <><div className="qform__spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Sending...</>
                                                ) : (
                                                    <>
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4z" /></svg>
                                                        Get My Quote
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                    )}
                                    <p className="qform__note-bottom">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                        No hidden fees · Fast response · 100% free
                                    </p>
                                </footer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {!form && <Footer />}
        </>
    );
};

function QuoteForm(props) {
    return (
        <Suspense fallback={<div className="qform__suspense-fallback" aria-busy="true" aria-label="Loading quote form" />}>
            <QuoteFormInner {...props} />
        </Suspense>
    );
}

export default QuoteForm;
