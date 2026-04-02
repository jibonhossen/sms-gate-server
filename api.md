# SMS Gateway API Documentation

This API allows you to queue SMS messages, check their status, and manage user balances. The gateway enforces a 5-second throttling delay between outgoing messages to ensure reliable delivery.

## Base URL
`http://localhost:3333/api/v1`

## Authentication
Most endpoints require authentication via a Bearer Token.
- **Header**: `Authorization: Bearer <your_token>`

---

## 1. Authentication Endpoints

### **User Signup**
Register a new account to get an access token.
- **URL**: `/auth/signup`
- **Method**: `POST`
- **Body**:
    ```json
    {
      "fullName": "John Doe",
      "email": "john@example.com",
      "password": "securepassword123",
      "passwordConfirmation": "securepassword123"
    }
    ```
- **Response (200)**:
    ```json
    {
      "user": { "id": 1, "email": "john@example.com", ... },
      "token": "oat_..."
    }
    ```

---

## 2. SMS Management

### **Send SMS**
Queues an SMS for delivery.
- **URL**: `/sms/send`
- **Method**: `POST`
- **Auth required**: Yes
- **Body**:
    ```json
    {
      "to": "+8801308565614",
      "message": "Hello from the API!"
    }
    ```
- **Response (200)**:
    ```json
    {
      "message": "Message queued and funds reserved",
      "messageId": 12,
      "status": "queued"
    }
    ```
- **Special Statuses**:
    - `queued`: Successfully queued and funds deducted.
    - `pending_balance`: Insufficient funds. Will retry automatically once balance is added.

### **Check SMS Status**
Retrieve the current status of a queued message.
- **URL**: `/sms/status/:id`
- **Method**: `GET`
- **Auth required**: Yes
- **Response (200)**:
    ```json
    {
      "id": 12,
      "status": "sent",
      "to": "+8801308565614",
      "text": "Hello from the API!"
    }
    ```

---

## 3. Account Management

### **Add Balance**
Add funds to a user's account for testing.
- **URL**: `/balance/add`
- **Method**: `POST`
- **Body**:
    ```json
    {
      "userId": 1,
      "amount": 10.00
    }
    ```
- **Response (200)**:
    ```json
    {
      "message": "Added 10 to user John Doe",
      "newBalance": 15.00
    }
    ```

---

## Throttling & Policy
- **Mandatory Gap**: The system enforces a **5-second delay** between each SMS attempt to prevent overloading the gateway.
- **Cost**: Each SMS currently costs **1.00 unit**.
- **Phone Format**: Use the international format (e.g., `+880...`) for all `to` numbers.



curl -X POST http://localhost:3333/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Jibon Hossen",
    "email": "[EMAIL_ADDRESS]",
    "password": "password123",
    "passwordConfirmation": "password123"
  }'
