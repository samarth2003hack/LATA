import { useState } from "react";
import { adminFetch, basicAuth, rupees } from "../api.js";
import OrderDetails from "../components/OrderDetails.jsx";
import PhotoList from "../components/PhotoList.jsx";
import StockManager from "../components/StockManager.jsx";
import AddDesign from "../components/AddDesign.jsx";
import EditDesigns from "../components/EditDesigns.jsx";
import AddProduct from "../components/AddProduct.jsx";

const INPUT = "mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2";
// The same rules as AdminOrderService in the backend
const NEXT = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["in_progress", "ready", "cancelled"],
  in_progress: ["ready", "cancelled"],
  ready: ["delivered", "cancelled"],
};

function Admin() {
  const [auth, setAuth] = useState("");
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);
  const [designsVersion, setDesignsVersion] = useState(0);
  const [stockVersion, setStockVersion] = useState(0);

  async function load(nextAuth) {
    setError("");
    try {
      setOrders(await adminFetch("/api/admin/orders", nextAuth));
      setAuth(nextAuth);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogin(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    load(basicAuth(form.get("email"), form.get("password")));
  }
  async function changeStatus(id, status) {
    if (
      status === "cancelled" &&
      !window.confirm(`Cancel order #${id}? This cannot be undone.`)
    ) {
      return;
    }
    try {
      await adminFetch(`/api/admin/orders/${id}/status`, auth, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await load(auth);
    } catch (err) {
      setError(err.message);
    }
  }

  if (!auth) {
    return (
      <form className="mx-auto max-w-sm space-y-3" onSubmit={handleLogin}>
        <h1 className="page-title">Admin sign in</h1>
        <label className="block text-sm">
          Email
          <input
            className={INPUT}
            name="email"
            type="email"
            autoComplete="username"
            required
          />
        </label>
        <label className="block text-sm">
          Password
          <input
            className={INPUT}
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        {error && (
          <p className="text-berry-dark" role="alert">
            {error}
          </p>
        )}
        <button className="button w-full" type="submit">
          Sign in
        </button>
      </form>
    );
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1>Orders</h1>
        <div className="flex gap-2">
          <button className="chip" onClick={() => load(auth)}>
            Refresh
          </button>
          <button
            className="chip"
            onClick={() => {
              setAuth("");
              setOrders([]);
            }}
          >
            Sign out
          </button>
        </div>
      </div>
      <AddDesign
        auth={auth}
        onCreated={() => setDesignsVersion((v) => v + 1)}
      />
      <PhotoList
        key={`design-photos-${designsVersion}`}
        auth={auth}
        title="Design photos"
        path="/api/designs"
        idField="designCode"
        nameField="title"
      />
      <EditDesigns
        auth={auth}
        version={designsVersion}
        onChanged={() => setDesignsVersion((v) => v + 1)}
      />
      <AddProduct
        auth={auth}
        onStockChanged={() => setStockVersion((v) => v + 1)}
      />
      <PhotoList
        key={`product-photos-${stockVersion}`}
        auth={auth}
        title="Product photos"
        path="/api/admin/products"
        idField="id"
        nameField="name"
      />
      <StockManager key={`stock-${stockVersion}`} auth={auth} />
      {error && (
        <p className="mb-3 text-berry-dark" role="alert">
          {error}
        </p>
      )}
      {orders.length === 0 && <p>No orders yet.</p>}

      <ul className="space-y-3">
        {orders.map((order) => (
          <li
            className="rounded-2xl border border-blush bg-white p-4"
            key={order.orderId}
          >
            <div className="flex justify-between gap-3">
              <h3>
                #{order.orderId} · {order.customerName}
              </h3>
              <p className="price">{rupees(order.totalInr)}</p>
            </div>
            <p className="muted">
              {order.customerPhone} ·{" "}
              {new Date(order.createdAt).toLocaleString("en-IN")}
            </p>
            <p className="mt-2 text-sm font-medium capitalize">
              {order.status.replace("_", " ")} · payment {order.paymentStatus}
            </p>
            <button
              className="mt-2 cursor-pointer text-sm text-berry-dark underline"
              onClick={() =>
                setOpenId(openId === order.orderId ? null : order.orderId)
              }
            >
              {openId === order.orderId ? "Hide details" : "View details"}
            </button>

            {openId === order.orderId && (
              <OrderDetails
                id={order.orderId}
                auth={auth}
                status={order.status}
                onPriceChanged={() => load(auth)}
              />
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {NEXT[order.status]?.map((status) => (
                <button
                  key={status}
                  className="chip capitalize"
                  onClick={() => changeStatus(order.orderId, status)}
                >
                  {status === "cancelled"
                    ? "Cancel order"
                    : `Mark ${status.replace("_", " ")}`}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Admin;
