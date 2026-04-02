# SMS Gateway Server - Project Documentation

This project is a dedicated SMS Gateway management server built with **AdonisJS 6**. It manages incoming SMS requests, queues them, and handles automated delivery through the `sms-gate.app` public cloud service, with integrated balance management and throttling.

---

## 1. Technical Stack
- **Framework**: AdonisJS 6 (Node.js)
- **Database**: SQLite (via Lucid ORM)
- **Authentication**: AdonisJS Access Tokens (OAT)
- **Validation**: VineJS
- **HTTP Client**: Native Fetch API

---

## 2. Core Architecture

The server operates using a **Service-Worker pattern** designed for high reliability and throughput compliance.

### **A. SMS Service (`app/services/sms_service.ts`)**
Responsible for the actual communication with the external gateway.
- **Protocol**: Basic Authentication + JSON Payload.
- **Provider**: [SMS Gateway for Android™](https://docs.sms-gate.app/).
- **Logic**: Handles the transition of message states and balance deduction.

### **B. Background Queue Worker (`app/services/queue_worker.ts`)**
A singleton background loop that processes messages.
- **Throttling**: **Enforces a 5-second mandatory gap** between every message dispatch.
- **Intelligent Processing**: Automatically picks up `pending_balance` messages as soon as a user's account balance is restored.
- **Fault Tolerance**: Implements retry logic and error logging to prevent loop crashes.

### **C. Queue Provider (`providers/queue_provider.ts`)**
Registers the `QueueWorker` into the application lifecycle, ensuring it starts automatically when the HTTP server boots but stays inactive during CLI commands (like migrations).

---

## 3. Database Schema

### **Users Table**
- `balance`: `decimal(12, 2)` - Tracks the user's current credits.
- Standard auth fields: `email`, `password`, `fullName`.

### **Messages Table**
- `user_id`: Foreign key to users.
- `phone_number`: Recipient number (Format: `+880...`).
- `message_text`: The content of the SMS.
- `cost`: Amount to deduct (Default: `1.00`).
- `status`:
    - `queued`: Ready to be sent.
    - `pending_balance`: Waiting for user top-up.
    - `sent`: Successfully delivered to gateway.
    - `failed`: API error or invalid number.

---

## 4. Key Logic & Business Rules

### **Balance-Based Processing**
1. User requests SMS.
2. If `balance >= cost`: Status set to `queued`, balance deducted.
3. If `balance < cost`: Status set to `pending_balance`.
4. Once funds are added via `/balance/add`, the `QueueWorker` automatically shifts `pending_balance` to `queued` and deducts the amount.

### **Throttling compliance**
To avoid overwhelming the gateway and comply with user requirements, the `QueueWorker` uses a `setTimeout` of 5000ms between *every single* message sending event, regardless of the message's origin or system load.

---

## 5. Setup & Installation

### **Environment Variables (.env)**
```env
SMS_GATE_USERNAME=your_username
SMS_GATE_PASSWORD=your_password
```

### **Running for Development**
```bash
# 1. Install dependencies
npm install

# 2. Run migrations
node ace migration:run

# 3. Start server
npm run dev
```

---

## 6. API Documentation
Detailed API endpoint documentation for integration can be found in:
👉 [api.md](file:///Users/jibonhossen/Desktop/MOTIA-DEVLOPMENT/sms-server/api.md)
