
import React, { useEffect, useState } from "react";

const initialData = [];

export default function App() {
  const [records, setRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("marketbridge-data")) || initialData;
    } catch {
      return initialData;
    }
  });

  const [role, setRole] = useState("customer");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [destination, setDestination] = useState("");

  useEffect(() => {
    localStorage.setItem("marketbridge-data", JSON.stringify(records));
  }, [records]);

  function addRecord(e) {
    e.preventDefault();

    if (!product.trim() || Number(quantity) <= 0) {
      alert("Enter a product and a valid quantity.");
      return;
    }

    if (role === "customer" && !destination.trim()) {
      alert("Please enter a destination.");
      return;
    }

    setRecords([
      ...records,
      {
        id: Date.now(),
        product: product.trim(),
        quantity: Number(quantity),
        destination: role === "customer" ? destination.trim() : "All locations",
        type: role,
      },
    ]);

    setProduct("");
    setQuantity("");
    setDestination("");
  }

  const products = [...new Set(records.map(
    item => item.product.toLowerCase()
  ))];

  const summary = products.map(name => {
    const demand = records
      .filter(item => item.product.toLowerCase() === name && item.type === "customer")
      .reduce((sum, item) => sum + item.quantity, 0);

    const stock = records
      .filter(item => item.product.toLowerCase() === name && item.type === "retailer")
      .reduce((sum, item) => sum + item.quantity, 0);

    return {
      name,
      demand,
      stock,
      shortage: Math.max(0, demand - stock),
    };
  });

  const totalDemand = summary.reduce((sum, item) => sum + item.demand, 0);
  const totalStock = summary.reduce((sum, item) => sum + item.stock, 0);
  const totalShortage = summary.reduce((sum, item) => sum + item.shortage, 0);

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #f3f6fb; }
        .app { min-height: 100vh; color: #172033; }
        header { background: #102b50; color: white; padding: 24px 7%; }
        header h1 { margin: 0; font-size: 28px; }
        header p { margin: 8px 0 0; color: #c5d5e9; }
        main { max-width: 1100px; margin: 30px auto; padding: 0 20px; }
        .tabs { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 22px; }
        button { cursor: pointer; border: 0; border-radius: 8px; padding: 12px 18px; font-weight: bold; }
        .tab { background: white; color: #17375e; }
        .tab.active { background: #1765c1; color: white; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap: 15px; margin-bottom: 22px; }
        .card, .panel { background: white; padding: 22px; border-radius: 13px; box-shadow: 0 3px 15px #152b4610; }
        .card p { color: #68778d; margin: 0 0 10px; }
        .card h2 { margin: 0; font-size: 28px; color: #1765c1; }
        .panel { margin-bottom: 22px; }
        .panel h2 { margin-top: 0; }
        form { display: grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap: 13px; align-items: end; }
        label { display: block; font-size: 13px; font-weight: bold; margin-bottom: 7px; }
        input { width: 100%; padding: 12px; border: 1px solid #d5deea; border-radius: 7px; font-size: 15px; }
        .submit { background: #1765c1; color: white; width: 100%; }
        table { width: 100%; border-collapse: collapse; text-align: left; }
        th, td { padding: 13px 10px; border-bottom: 1px solid #e8edf3; }
        th { color: #65748a; font-size: 13px; }
        .warning { color: #c15b16; font-weight: bold; }
        .good { color: #13834b; font-weight: bold; }
        .muted { color: #718096; font-size: 14px; }
        .record { display: flex; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid #edf0f5; }
        .reset { background: #fff0f0; color: #b42318; }
        footer { text-align: center; color: #718096; padding: 25px; font-size: 13px; }
        @media(max-width:600px) { header { padding: 22px; } main { padding: 0 12px; } th,td { padding: 9px 5px; font-size: 12px; } }
      `}</style>

      <header>
        <h1>MarketBridge</h1>
        <p>Connecting customer demand with retailer supply</p>
      </header>

      <main>
        <div className="tabs">
          <button className={`tab ${role === "customer" ? "active" : ""}`}
            onClick={() => setRole("customer")}>
            Customer
          </button>
          <button className={`tab ${role === "retailer" ? "active" : ""}`}
            onClick={() => setRole("retailer")}>
            Retailer
          </button>
          <button className={`tab ${role === "dashboard" ? "active" : ""}`}
            onClick={() => setRole("dashboard")}>
            Dashboard
          </button>
        </div>

        {role !== "dashboard" && (
          <section className="panel">
            <h2>{role === "customer" ? "Submit Product Demand" : "Update Available Stock"}</h2>
            <p className="muted">
              {role === "customer"
                ? "Tell retailers which products and quantities customers need."
                : "Enter the quantity of products currently available."}
            </p>

            <form onSubmit={addRecord}>
              <div>
                <label>Product name</label>
                <input value={product} onChange={e => setProduct(e.target.value)}
                  placeholder="e.g. Rice" required />
              </div>

              <div>
                <label>Quantity (units)</label>
                <input type="number" min="1" value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  placeholder="Enter quantity" required />
              </div>

              {role === "customer" && (
                <div>
                  <label>Destination</label>
                  <input value={destination}
                    onChange={e => setDestination(e.target.value)}
                    placeholder="e.g. Pune" required />
                </div>
              )}

              <button className="submit" type="submit">
                {role === "customer" ? "Submit Demand" : "Update Stock"}
              </button>
            </form>
          </section>
        )}

        <div className="cards">
          <div className="card">
            <p>Total Customer Demand</p>
            <h2>{totalDemand}</h2>
          </div>
          <div className="card">
            <p>Total Retailer Stock</p>
            <h2>{totalStock}</h2>
          </div>
          <div className="card">
            <p>Additional Stock Needed</p>
            <h2>{totalShortage}</h2>
          </div>
        </div>

        <section className="panel">
          <h2>Smart Stock Recommendations</h2>
          <p className="muted">Demand is compared with available retailer stock.</p>

          {summary.length === 0 ? (
            <p className="muted">No data yet. Submit customer demand or retailer stock to begin.</p>
          ) : (
            <div style={{overflowX: "auto"}}>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Demand</th>
                    <th>Available stock</th>
                    <th>Additional stock needed</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.map(item => (
                    <tr key={item.name}>
                      <td>{item.name}</td>
                      <td>{item.demand}</td>
                      <td>{item.stock}</td>
                      <td className={item.shortage > 0 ? "warning" : "good"}>
                        {item.shortage > 0
                          ? `Order ${item.shortage} more`
                          : "Stock sufficient"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="panel">
          <h2>Recent Submissions</h2>
          {records.length === 0 ? (
            <p className="muted">No submissions yet.</p>
          ) : (
            [...records].reverse().map(item => (
              <div className="record" key={item.id}>
                <div>
                  <strong>{item.product}</strong>
                  <div className="muted">
                    {item.type === "customer" ? "Customer demand" : "Retailer stock"}
                    {item.type === "customer" && ` · ${item.destination}`}
                  </div>
                </div>
                <strong>{item.quantity} units</strong>
              </div>
            ))
          )}
        </section>

        <button className="reset" onClick={() => {
          if (window.confirm("Delete all demo submissions?")) setRecords([]);
        }}>
          Reset Demo Data
        </button>
      </main>

      <footer>MarketBridge · Smarter Demand and Supply Management</footer>
    </div>
  );
}
