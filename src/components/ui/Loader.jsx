export default function Loader() {
  return (
    <div className="p-3 border rounded">
      <div className="placeholder-glow">
        <div
          className="placeholder col-6 mb-2"
          style={{ height: "20px" }}
        ></div>
        <div
          className="placeholder col-8 mb-2"
          style={{ height: "20px" }}
        ></div>
        <div
          className="placeholder col-12 mb-3"
          style={{ height: "120px" }}
        ></div>
        <div className="placeholder col-4" style={{ height: "20px" }}></div>
      </div>
    </div>
  );
}
