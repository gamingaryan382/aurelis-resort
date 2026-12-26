"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Calendar, Users, Home, CheckCircle2, AlertCircle } from "lucide-react";
import { RESIDENCES, formatConceptPrice } from "@/data/resortData";
import { useResort } from "@/context/ResortContext";

function toIsoDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function BookingSection() {
  const { currency, selectedResidenceId, setSelectedResidenceId } = useResort();

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const defaultCheckIn = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 14);
    return toIsoDate(d);
  }, [today]);

  const defaultCheckOut = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 18);
    return toIsoDate(d);
  }, [today]);

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedResidence =
    RESIDENCES.find((r) => r.id === selectedResidenceId) ?? RESIDENCES[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
    return diff;
  }, [checkIn, checkOut]);

  const minDateStr = toIsoDate(today);

  const validateDates = (): string | null => {
    if (!checkIn || !checkOut) {
      return "Please select both check-in and check-out dates.";
    }
    if (checkIn < minDateStr) {
      return "Check-in date cannot be in the past.";
    }
    if (nights < 1) {
      return "Check-out date must be at least one night after check-in.";
    }
    if (nights > 30) {
      return "For sanctuary stays exceeding 30 nights, please note your request for private concierge planning.";
    }
    const totalGuests = adults + children;
    if (totalGuests > selectedResidence.maxGuests * rooms) {
      return `${selectedResidence.name} accommodates up to ${selectedResidence.maxGuests} guests per villa. Please increase villas or choose the Presidential Cliffside Villa.`;
    }
    return null;
  };

  const handleCheckAvailability = () => {
    const err = validateDates();
    if (err) {
      setErrorMessage(err);
      setAvailabilityChecked(false);
      return;
    }
    setErrorMessage(null);
    setAvailabilityChecked(true);
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const dateErr = validateDates();
    if (dateErr) {
      setErrorMessage(dateErr);
      return;
    }
    if (!guestName.trim()) {
      setErrorMessage("Please enter your name for the sanctuary inquiry.");
      return;
    }
    if (!guestEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      setErrorMessage("Please provide a valid email address for your dossier.");
      return;
    }

    setErrorMessage(null);
    const refCode = `AUR-${Math.floor(100000 + Math.random() * 899999)}`;
    setSubmittedRef(refCode);
  };

  const subtotalUsd = Math.max(1, nights) * selectedResidence.startingPriceUsd * rooms;

  return (
    <section
      id="booking"
      className="bg-[#091B26] text-[#FAF7F0] py-24 sm:py-32 lg:py-40 border-t border-[#C6A870]/25"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#C6A870] mb-4">
              04 · Private Reservations &amp; Concierge Inquiry
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] uppercase">
              Reserve Your
              <br />
              <span className="italic font-normal text-[#D6BC8B]">
                Sanctuary Stay.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#FAF7F0]/75 font-light leading-relaxed">
              Select your preferred dates, residence category, and guest party to
              preview illustrative seasonal availability and prepare a tailored
              concierge inquiry.
            </p>
            <p className="mt-2 text-[10px] tracking-[0.22em] uppercase text-[#D6BC8B]">
              Frontend Concept Demonstration · No Real Bookings or Charges Processed
            </p>
          </div>
        </div>

        {/* Main Booking Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#C6A870]/35 bg-[#0E2B3B]/45">
          {/* Left Interactive Form */}
          <form
            onSubmit={handleSubmitInquiry}
            noValidate
            className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-8"
          >
            {/* Dates Row */}
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870] mb-4 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>01 · Stay Dates</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Check-In Date
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    min={minDateStr}
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      setSubmittedRef(null);
                      setAvailabilityChecked(false);
                    }}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3.5 text-sm text-[#FAF7F0] focus:border-[#C6A870] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Check-Out Date
                  </label>
                  <input
                    id="booking-checkout"
                    type="date"
                    min={checkIn || minDateStr}
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      setSubmittedRef(null);
                      setAvailabilityChecked(false);
                    }}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3.5 text-sm text-[#FAF7F0] focus:border-[#C6A870] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Guests & Rooms Row */}
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870] mb-4 flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                <span>02 · Party &amp; Villas</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="booking-adults"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Adults
                  </label>
                  <select
                    id="booking-adults"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3.5 text-sm text-[#FAF7F0] focus:border-[#C6A870] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Adult" : "Adults"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-children"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Children
                  </label>
                  <select
                    id="booking-children"
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3.5 text-sm text-[#FAF7F0] focus:border-[#C6A870] focus:outline-none"
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-rooms"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Residences
                  </label>
                  <select
                    id="booking-rooms"
                    value={rooms}
                    onChange={(e) => setRooms(Number(e.target.value))}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3.5 text-sm text-[#FAF7F0] focus:border-[#C6A870] focus:outline-none"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Villa" : "Villas"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Residence Category Selection */}
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870] mb-4 flex items-center gap-2">
                <Home className="w-3.5 h-3.5" />
                <span>03 · Select Residence</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RESIDENCES.map((res) => {
                  const active = res.id === selectedResidence.id;
                  return (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => {
                        setSelectedResidenceId(res.id);
                        setSubmittedRef(null);
                      }}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        active
                          ? "border-[#C6A870] bg-[#091B26]"
                          : "border-[#FAF7F0]/15 bg-[#091B26]/40 hover:border-[#C6A870]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg text-[#FAF7F0]">
                          {res.name}
                        </span>
                        {active && (
                          <span className="w-2 h-2 bg-[#C6A870] shrink-0" />
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-[#D6BC8B]">
                        {formatConceptPrice(res.startingPriceUsd, currency)} / night
                        · {res.guests}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleCheckAvailability}
                  className="px-5 py-2.5 border border-[#C6A870]/70 text-[#D6BC8B] hover:bg-[#C6A870] hover:text-[#091B26] text-[10px] tracking-[0.24em] uppercase transition-colors cursor-pointer"
                >
                  Check Illustrative Availability
                </button>
              </div>
            </div>

            {/* Guest Inquiry Details */}
            <div className="pt-4 border-t border-[#FAF7F0]/15 space-y-5">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870]">
                04 · Guest Contact Details
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="Elena Vance"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:border-[#C6A870] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    placeholder="guest@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:border-[#C6A870] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-[10px] tracking-[0.22em] uppercase text-[#FAF7F0]/70 mb-2"
                >
                  Private Preferences (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  placeholder="Yacht charter interest, Mareia Chef's table, or wellness residency..."
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  className="w-full bg-[#091B26] border border-[#C6A870]/40 px-4 py-3 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:border-[#C6A870] focus:outline-none resize-none"
                />
              </div>
            </div>

            {/* Validation Feedback */}
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-3 p-4 bg-[#4A1C1C]/50 border border-[#E5989B]/60 text-xs text-[#FAF7F0]"
              >
                <AlertCircle className="w-4 h-4 text-[#E5989B] shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {availabilityChecked && !errorMessage && !submittedRef && (
              <div className="flex items-start gap-3 p-4 bg-[#1E3A2F]/60 border border-[#C6A870]/50 text-xs text-[#FAF7F0]">
                <CheckCircle2 className="w-4 h-4 text-[#D6BC8B] shrink-0 mt-0.5" />
                <span>
                  Illustrative availability confirmed for {nights}{" "}
                  {nights === 1 ? "night" : "nights"} in {selectedResidence.name}.
                  Complete your contact details below to generate your inquiry
                  dossier.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-[#C6A870] text-[#091B26] hover:bg-[#FAF7F0] text-xs tracking-[0.26em] uppercase font-semibold transition-colors cursor-pointer"
            >
              Reserve Your Experience
            </button>
          </form>

          {/* Right Live Booking Summary / Confirmed Inquiry Dossier */}
          <div className="lg:col-span-5 bg-[#FAF7F0] text-[#1C1F22] p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#C6A870]/35">
            {submittedRef ? (
              <div className="space-y-6 my-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1E3A2F] text-[#FAF7F0] text-[10px] tracking-[0.24em] uppercase">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D6BC8B]" />
                  <span>Demonstration Inquiry Logged</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#091B26] font-light">
                  Your Sanctuary Dossier Is Prepared.
                </h3>

                <p className="text-sm text-[#1C1F22]/80 font-light leading-relaxed">
                  Thank you, <strong className="font-medium">{guestName}</strong>.
                  This frontend demonstration has recorded your illustrative stay
                  parameters under reference{" "}
                  <strong className="font-medium text-[#091B26]">
                    {submittedRef}
                  </strong>
                  . No live booking or financial transaction has occurred.
                </p>

                <div className="p-5 bg-[#E4DAC8]/55 border border-[#CBBBA0] space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#1C1F22]/75 uppercase tracking-wider">
                      Residence
                    </span>
                    <span className="font-medium text-[#091B26]">
                      {rooms} × {selectedResidence.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1C1F22]/75 uppercase tracking-wider">
                      Dates
                    </span>
                    <span className="font-medium text-[#091B26]">
                      {checkIn} → {checkOut} ({nights} nights)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1C1F22]/75 uppercase tracking-wider">
                      Guests
                    </span>
                    <span className="font-medium text-[#091B26]">
                      {adults} Adults{children > 0 ? `, ${children} Children` : ""}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#CBBBA0]">
                    <span className="text-[#1C1F22]/75 uppercase tracking-wider">
                      Illustrative Estimate ({currency})
                    </span>
                    <span className="font-serif text-xl text-[#091B26]">
                      {formatConceptPrice(subtotalUsd, currency)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-6 py-3 border border-[#091B26] text-[#091B26] hover:bg-[#091B26] hover:text-[#FAF7F0] text-[10px] tracking-[0.24em] uppercase transition-colors cursor-pointer"
                >
                  Modify Inquiry Details
                </button>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-[10px] tracking-[0.26em] uppercase text-[#785B2D] mb-4">
                    Stay Summary
                  </p>

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#091B26] mb-5">
                    <Image
                      src={selectedResidence.primaryImage}
                      alt={selectedResidence.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>

                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#1E3A2F]">
                    {selectedResidence.category}
                  </p>
                  <h3 className="font-serif text-3xl text-[#091B26] font-light mt-1">
                    {selectedResidence.name}
                  </h3>
                  <p className="text-xs text-[#1C1F22]/70 mt-1">
                    {selectedResidence.areaSqm} m² · {selectedResidence.poolSpec}
                  </p>

                  <dl className="mt-6 pt-6 border-t border-[#CBBBA0]/70 space-y-3 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-[#1C1F22]/75">Stay Duration</dt>
                      <dd className="font-medium text-[#091B26]">
                        {nights > 0
                          ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
                          : "Select valid dates"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#1C1F22]/75">Party Size</dt>
                      <dd className="font-medium text-[#091B26]">
                        {adults} Adults
                        {children > 0 ? `, ${children} Children` : ""} · {rooms}{" "}
                        {rooms === 1 ? "Villa" : "Villas"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#1C1F22]/75">
                        Concept Nightly Rate ({currency})
                      </dt>
                      <dd className="font-medium text-[#091B26]">
                        {formatConceptPrice(
                          selectedResidence.startingPriceUsd,
                          currency
                        )}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#1C1F22]/75">
                        Private Arrival &amp; Villa Host
                      </dt>
                      <dd className="font-medium text-[#1E3A2F]">Complimentary</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-6 border-t border-[#CBBBA0]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#1C1F22]/75">
                      Illustrative Total ({currency})
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl text-[#091B26]">
                      {nights > 0
                        ? formatConceptPrice(subtotalUsd, currency)
                        : "—"}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] text-[#1C1F22]/75 leading-relaxed">
                    Displayed pricing is an illustrative concept estimate for
                    demonstration purposes only. Submitting sends no live
                    reservation.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
