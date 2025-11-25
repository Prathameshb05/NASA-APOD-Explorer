export default function DetailModal({ data, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{data.title}</h2>

        {data.media_type === "image" ? (
          <img src={data.hdurl || data.url} alt={data.title} />
        ) : (
          <iframe width="100%" height="400" src={data.url}></iframe>
        )}

        <p style={{ marginTop: 15 }}>{data.explanation}</p>

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
