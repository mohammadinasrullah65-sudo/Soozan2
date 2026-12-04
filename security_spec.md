# Security Specification & Red Team Audit — Soozan Marketplace

## 1. Data Invariants
1. **Product Authorship & Moderation**:
   - A non-admin producer can only create a product with `producerUid == request.auth.uid` and `status == 'pending'`.
   - Only the verified Admin (`mohammadinasrullah65@gmail.com` with `email_verified == true`) can set `status` to `'approved'` or `'rejected'`, edit any product, or delete published products.
   - Public buyers can only `get` or `list` products where `status == 'approved'`.
2. **Order PII Isolation & Integrity**:
   - Every order contains customer PII (`fullName`, `email`, `whatsapp`, `postalAddress`) and MUST belong to `buyerUid == request.auth.uid`.
   - Only the order owner (`buyerUid == request.auth.uid`) or the verified Admin can read (`get`/`list`) an order.
   - A buyer creating an order MUST initialize `paymentStatus == 'awaiting_payment'`, `shippingStatus == 'pending_review'`, `trackingCode == ''`, and `adminNotes == ''`.
   - Only the verified Admin can update payment status, shipping status, tracking codes, or delete orders.
3. **Store Settings Control**:
   - Public buyers can `get` `/storeSettings/main` (non-PII business contact & payment instructions), while `list` is disabled and only the verified Admin can write.
4. **Temporal & ID Integrity**:
   - All `productId`, `orderId`, `settingId` must match `^[a-zA-Z0-9_-]+$` (`<= 128` chars).
   - `createdAt` must equal `request.time` on creation and remain immutable on update; `updatedAt` must equal `request.time`.

## 2. Dirty Dozen Adversarial Payloads
1. **Self-Approval Attack**: Producer creates `/products/p1` with `status: 'approved'` while not admin -> `PERMISSION_DENIED`.
2. **UID Spoofing on Product**: Producer creates `/products/p2` with `producerUid: 'other_user_uid'` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Product**: Producer creates `/products/p3` with extra ghost field `isFeatured: true` -> `PERMISSION_DENIED`.
4. **Pending Product Hijack**: Producer updates another producer's `/products/p1` -> `PERMISSION_DENIED`.
5. **Published Product Tampering**: Producer edits or deletes their own already-approved product without admin permission -> `PERMISSION_DENIED`.
6. **ID Poisoning**: Request writes to `/products/invalid$$$id_over_128_chars...` -> `PERMISSION_DENIED`.
7. **Unverified Email Spoof**: User with `email: 'mohammadinasrullah65@gmail.com'` and `email_verified: false` attempts admin update -> `PERMISSION_DENIED`.
8. **Order PII Scraping**: Authenticated non-admin user runs `list` on `/orders` without `where('buyerUid', '==', uid)` -> `PERMISSION_DENIED`.
9. **Cross-User Order Read**: Buyer B attempts `get` on `/orders/order_owned_by_A` -> `PERMISSION_DENIED`.
10. **Order Payment Bypass**: Buyer creates `/orders/o1` with `paymentStatus: 'paid_verified'` -> `PERMISSION_DENIED`.
11. **Order State Tampering**: Buyer updates `/orders/o1` to set `shippingStatus: 'shipped_dhl'` -> `PERMISSION_DENIED`.
12. **Client Timestamp Forgery**: User creates `/products/p4` or `/orders/o2` with backdated `createdAt` (`!= request.time`) -> `PERMISSION_DENIED`.
