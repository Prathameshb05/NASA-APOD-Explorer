import { useEffect, useState } from "react";
import {
  fetchTodayApod,
  fetchApodByDate,
  fetchRecentApods,
} from "./api";
import "./styles.css";

function App() {
  const [todayData, setTodayData] = useState(null);
  const [date, setDate] = useState("");
  const [dateData, setDateData] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchTodayApod()
      .then(setTodayData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchRecentApods()
      .then(setRecent)
      .catch(err => setError(err.message));
  }, []);

  const handleDateSearch = () => {
    if (!date) return;
    setLoading(true);
    fetchApodByDate(date)
      .then(setDateData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  const openModal = (item) => setModalData(item);
  const closeModal = () => setModalData(null);

  const renderMedia = (item) => {
    if (item.media_type === "image") {
      return <img src={item.url} alt={item.title} className="media" />;
    } else if (item.media_type === "video") {
      return (
        <iframe
          title={item.title}
          src={item.url}
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="media"
        />
      );
    }
    return null;
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🚀 NASA APOD Explorer</h1>
        <p className="subtitle">Explore the Universe in Luxury</p>
      </header>

      {error && <p className="error">{error}</p>}

      {/* Today’s APOD */}
      <section className="section">
        <h2>Today's APOD</h2>
        {loading && !todayData ? (
          <p className="loading">Loading...</p>
        ) : todayData ? (
          <div className="card highlight">
            {renderMedia(todayData)}
            <h3>{todayData.title}</h3>
            <p>{todayData.explanation}</p>
          </div>
        ) : null}
      </section>

      {/* Search by Date */}
      <section className="section">
        <h2>Search APOD by Date</h2>
        <div className="search-container">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="date-input"
          />
          <button onClick={handleDateSearch} className="search-button">
            Search
          </button>
        </div>

        {loading && dateData === null && <p className="loading">Loading...</p>}

        {dateData && (
          <div className="card">
            {renderMedia(dateData)}
            <h3>{dateData.title}</h3>
            <p>{dateData.explanation}</p>
          </div>
        )}
      </section>

      {/* Recent APODs */}
      <section className="section">
        <h2>Recent APODs</h2>
        <div className="gallery">
          {recent.map((item, i) => (
            <div
              key={i}
              className="gallery-card"
              onClick={() => openModal(item)}
            >
              {item.media_type === "image" ? (
                <img
                  src={item.url}
                  alt={item.title}
                  className="gallery-img"
                  loading="lazy"
                />
              ) : (
                <div className="video-placeholder">🎬 Play Video</div>
              )}
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {modalData && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✖</button>
            {renderMedia(modalData)}
            <h3>{modalData.title}</h3>
            <p>{modalData.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
