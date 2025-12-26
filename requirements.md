# Project Requirements: Care.xyz

**Goal:** Create a web application for reliable and trusted care services (child care, elderly care, special care).
**Platform Name:** Care.xyz

## Key Features
*   **Responsive Design:** Mobile, tablet, desktop.
*   **Authentication:** Email/Password, Google Social Login.
*   **Dynamic Booking:** Duration (days/hours), Location (Division, District, City, Area), Address.
*   **Cost Calculation:** Automatic (Duration * Service Charge).
*   **Booking Status:** Pending, Confirmed, Completed.
*   **My Bookings:** Track bookings and status.
*   **Services Overview:** Baby Care, Elderly Service, Sick People Service.
*   **Service Details:** Individual pages with "Book Service" button.

## Pages & Routes
1.  **Homepage**
    *   Banner/Slider
    *   About Section
    *   Services Overview
    *   Testimonials/Metrics
2.  **Service Detail Page (`/service/:service_id`)**
    *   Detailed info
    *   "Book Service" button -> Booking Page or Login
3.  **Booking Page (`/booking/:service_id`) - Private Route**
    *   Get data from resources (Zapshift?)
    *   Form: Duration, Location, Address.
    *   Show Total Cost.
    *   Confirm Booking -> Status: Pending.
4.  **Authentication**
    *   Login: Email, Password.
    *   Registration: Name, Email, Contact, Password (validation: 6+ chars, 1 upper, 1 lower), NID No.
    *   Redirect to Booking Page after reg.
    *   **Note:** Logged-in users should not be redirected to Login on private route reload.
5.  **My Booking Page (`/my-bookings`) - Private Route**
    *   List bookings: Service Name, Duration, Location, Total Cost, Status.
    *   Actions: View Details, Cancel Booking.
6.  **Error Page (404)**
    *   Not Found message, Home button.

## Challenges (Bonus/Requirements?)
*   Implement Metadata on Home & Service details page.
*   Email invoice on booking (simulated or real?).
*   **Optional:** Stripe Payment, Admin Dashboard.

## Technical Stack (Inferred)
*   **Framework:** Next.js (based on doc title).
*   **Styling:** Tailwind CSS (standard for modern responsive).
*   **Auth:** NextAuth.js or Firebase? (Doc mentions "Google Social Login").
*   **Database:** MongoDB or similar (implied by "booking saved").
