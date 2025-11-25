export default function Gallery({ items, onSelect }) {
  return (
    <div className="gallery">
      {items.map((item, idx) => (
        <div className="card" key={idx} onClick={() => onSelect(item)}>
          {item.media_type === "image" ? (
            <img src={item.url} alt={item.title} />
          ) : (
            <iframe width="100%" height="200" src={item.url}></iframe>
          )}
          <h3>{item.title}</h3>
          <p>{item.date}</p>
        </div>
      ))}
    </div>
  );
}
