-- Remembers which Google account placed an order.
-- Guest orders keep this empty, so they never appear in anyone's "My Orders".
ALTER TABLE orders ADD COLUMN account_id TEXT;

CREATE INDEX orders_account_id_idx ON orders (account_id);
