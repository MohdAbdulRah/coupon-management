# Coupon Management System

**Assignment Name: Coupon Management**\
A complete e-commerce coupon engine with full support for eligibility
rules, usage limits, date validation, and deterministic best-coupon
selection as per the assignment requirements.

### Features Implemented

-   Create coupons with complex eligibility rules
-   Find best applicable coupon with exact tie-breaking logic:
    1.  Highest discount amount
    2.  Earliest `endDate` (in case of tie)
    3.  Lexicographically smaller `code` (final tie-breaker)
-   Full support for all required eligibility conditions:
    -   `firstOrderOnly`, `allowedUserTiers`, `allowedCountries`
    -   `minCartValue`, `applicableCategories`, `excludedCategories`,
        `minItemsCount`
    -   `usageLimitPerUser`, date range validation
-   In-memory store with per-user usage tracking
-   Input validation using Zod
-   Clean architecture: store → service → routes

### Tech Stack

-   Node.js
-   Express.js
-   Zod (schema validation)
-   In-memory storage

### How to Run

#### Prerequisites

-   Node.js v18 or higher

#### Setup & Start

``` bash
git clone https://github.com/MohdAbdulRah/coupon-management.git
cd coupon-management
npm install

# Step 1: Seed default coupons (run only once)
node seed-once.js

# Step 2: Start server
node server.js
# or for development:
npx nodemon server.js
```

Server: http://localhost:3000

### APIs

**Method \| Endpoint \| Description**\
POST \| /api/coupons \| Create a new coupon\
POST \| /api/coupons/best \| Get best applicable coupon\
GET \| /api/coupons \| List all coupons (debug)

### Example Request (POST /api/coupons/best)

``` json
{
  "user": { "userId": "u1", "country": "IN", "ordersPlaced": 0 },
  "cart": { "items": [{ "unitPrice": 800, "quantity": 1 }] }
}
```

→ Returns **WELCOME100 (₹100 off)**

------------------------------------------------------------------------

### Seeding & State Management

-   Coupons seeded once via `seed-once.js`
-   `clearAllCoupons()` prevents state pollution (e.g., leftover TEST50)
-   Default seeded coupons: `WELCOME100`, `SAVE20`, `FASHION50`,
    `INDIA500`

### AI Usage Note

Used **Grok (by xAI)** only to debug one in-memory state pollution
issue.\
All logic, architecture, eligibility checks, and code were written
**100% by me**.

### Notes for Reviewer

-   All eligibility rules strictly enforced
-   Deterministic best coupon selection
-   Tested with edge cases
-   No UI/auth layer included as per assignment scope

------------------------------------------------------------------------

