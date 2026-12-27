import { Link } from "react-router";
import { rupees } from "../api.js";
import { useBag } from "../bag/useBag.js";
import Icon from "../components/Icon.jsx";

const STEPPER =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-blush disabled:opacity-40";

function Bag() {
  const { items, removeItem, changeQuantity } = useBag();
  const total = items.reduce((sum, i) => sum + i.priceInr * i.quantity, 0);

  if (items.length === 0) {
    return (
      <p>
        Your bag is empty.{" "}
        <Link className="text-berry-dark underline" to="/designs">
          Browse designs
        </Link>
      </p>
    );
  }

  return (
    <>
      <h1 className="page-title">My Bag</h1>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            className="rounded-2xl border border-blush bg-white p-4"
            key={item.key}
          >
            <div className="flex justify-between gap-3">
              <div>
                <h3>{item.title}</h3>
                <p className="muted">
                  {item.serviceId
                    ? "Your own item · starting price"
                    : (item.designCode ?? `${item.color} · ${item.size}`)}
                </p>
                {item.measurements && (
                  <p className="muted">
                    Measurements: {item.measurements.profileName}
                  </p>
                )}
                {item.notes && <p className="muted">Note: {item.notes}</p>}
              </div>
              <p className="price">{rupees(item.priceInr * item.quantity)}</p>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                className={STEPPER}
                onClick={() => changeQuantity(item.key, -1)}
                disabled={item.quantity === 1}
                aria-label="Decrease quantity"
              >
                <Icon name="minus" className="h-4 w-4" />
              </button>
              <span>{item.quantity}</span>
              <button
                className={STEPPER}
                onClick={() => changeQuantity(item.key, 1)}
                disabled={item.quantity === 20}
                aria-label="Increase quantity"
              >
                <Icon name="plus" className="h-4 w-4" />
              </button>
              <button
                className="ml-auto flex cursor-pointer items-center gap-1 text-sm text-berry-dark"
                onClick={() => removeItem(item.key)}
              >
                <Icon name="trash" className="h-4 w-4" />
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-4 flex justify-between text-lg font-semibold">
        <span>Total</span>
        <span>{rupees(total)}</span>
      </p>
      <Link
        className="button mt-4 inline-flex w-full items-center justify-center gap-2"
        to="/checkout"
      >
        Proceed to checkout
        <Icon name="arrow" />
      </Link>
    </>
  );
}

export default Bag;
