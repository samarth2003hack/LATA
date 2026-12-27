import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getJson, rupees } from "../api.js";
import { useBag } from "../bag/useBag.js";
import MeasurementFields from "../components/MeasurementFields.jsx";
import { readMeasurements } from "../measurements.js";
import Icon from "../components/Icon.jsx";

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER;

function DesignDetails() {
  const { code } = useParams();
  const { addItem } = useBag();
  const [result, setResult] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    getJson(`/api/designs/${encodeURIComponent(code)}`, controller.signal)
      .then((design) => setResult({ code, design }))
      .catch((err) => {
        if (err.name !== "AbortError") setResult({ code, error: true });
      });

    return () => controller.abort();
  }, [code]);

  const current = result?.code === code ? result : null;

  if (!current) return <p>Loading design...</p>;
  if (current.error) {
    return (
      <p>
        We couldn't load this design. <Link to="/designs">See all designs</Link>
      </p>
    );
  }

  const { design } = current;
  const message = `Hi LATA, I'm interested in design ${design.designCode} (${design.title}).`;

  return (
    <article className="details">
      <div className="card-image">
        {design.imageUrl ? (
          <img src={design.imageUrl} alt={design.title} />
        ) : (
          <span>{design.designCode}</span>
        )}
      </div>

      <div>
        <h1>{design.title}</h1>
        <p className="muted">
          {design.serviceName} · {design.designCode}
        </p>
        <p className="price big">{rupees(design.priceInr)}</p>
        {design.description && <p>{design.description}</p>}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const measurements = readMeasurements(form);
            const notes = form.get("notes").trim();

            addItem({
              key: `custom-${design.designCode}-${JSON.stringify([measurements, notes])}`,
              type: "custom",
              designCode: design.designCode,
              title: design.title,
              priceInr: design.priceInr,
              ...(measurements && { measurements }),
              ...(notes && { notes }),
            });
            setAdded(true);
          }}
        >
          <MeasurementFields />

          <label className="block text-sm">
            Notes for the tailor (optional)
            <textarea
              className="mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2"
              name="notes"
              maxLength={500}
              rows={3}
            />
          </label>

          <div className="flex flex-wrap gap-3 mt-4">
            <button className="button inline-flex items-center gap-2" type="submit">
              <Icon name="bag" />
              Add to bag
            </button>

            {WHATSAPP && (
              <a
                className="button outline inline-flex items-center gap-2"
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="chat" />
                Ask on WhatsApp
              </a>
            )}
          </div>

          {added && <p className="mt-3 text-berry-dark">Added to your bag.</p>}
        </form>
      </div>
    </article>
  );
}

export default DesignDetails;
