# Shuubh Architecture

## Layering

- Client (React dashboard/customer surfaces)
- Server (Express APIs + orchestration)
- AI engine (prediction/reply/recommendation modules)
- Integrations (WhatsApp/email webhook adapters)
- Shared constants (status/source enums)

## Hero Flow

1. Customer sends WhatsApp message.
2. `POST /webhook/whatsapp` receives and parses the message.
3. Order is created through service-layer transaction.
4. Inventory is decremented.
5. AI response is generated and returned.
6. Dashboard APIs reflect updated metrics and latest orders.
