export default function Dashboard({ data, onSelect }) {
  return (
    <div className="card" onClick={onSelect}>
      <h2>🌅 Today's APOD — {data.title}</h2>

      {data.media_type === "image" ? (
        <img src={data.url} alt={data.title} />
      ) : (
        <iframe width="100%" height="400" src={data.url}></iframe>
      )}

      <p>{data.date}</p>
    </div>
  );
}
