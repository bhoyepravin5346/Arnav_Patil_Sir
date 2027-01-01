'use client';

import { Fragment } from 'react';
import data from '@/data/landing.json';

const { booking } = data;

export const openBooking = () => window.dispatchEvent(new CustomEvent('openBooking'));

export default function BookButton({ id, showCaption = true, dark = false }) {
  return (
    <div className="mx-auto w-full max-w-md text-center">
      <button id={id} type="button" onClick={openBooking} className="btn-orange w-full px-5 py-4">
        <span className="block text-balance text-[15px] font-extrabold leading-snug sm:text-lg">
          {/* Each word stays whole, so "ONE-TO-ONE" never breaks at a hyphen. */}
          {booking.buttonLabel.split(' ').map((word, i) => (
            <Fragment key={i}>
              <span className="whitespace-nowrap">{word}</span>{' '}
            </Fragment>
          ))}
        </span>
        <span className="mt-1 block text-xs font-semibold tracking-wide">{booking.buttonSub}</span>
      </button>
      {showCaption && (
        <p className={`mt-3 text-sm ${dark ? 'text-white/55' : 'text-muted'}`}>{booking.caption}</p>
      )}
    </div>
  );
}
