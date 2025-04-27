# MKI-Ticket

An interactive bus ticket booking web application built with HTML, Tailwind CSS, DaisyUI, and vanilla JavaScript.

## Features
- Interactive 40-seat (`A1`–`J4`) selection grid with max 4-seat limit
- Live remaining seat counter and itemized fare summary table (`550 BDT/seat`)
- Coupon code support (`NEW15` for 15% off, `Couple 20` for 20% off after 4 seats)
- Phone number validation and DaisyUI confirmation modal

## Project Structure
- `index.html` — Layout, seat grid, fare summary, passenger form, and modal
- `script/script.js` — Seat selection state, pricing, coupon logic, and validation
- `style/style.css` — `Raleway` and `Inter` font utilities
- `images/` — Seat icons, banners, and coupon graphics

## Run Locally
Open `index.html` in any modern web browser.
