import { useState } from "react";

function ModalCardGrid({
  items,
  imageKey = "image",
  titleKey = "title",
  subtitleKey = "subtitle",
  contentKey = "description",
  previewLines = 3,
  imageHeight = "300px",
  columnsClassName = "col-lg-4 col-md-4 col-sm-12 m-b30",
}) {
  const [selectedItem, setSelectedItem] = useState(null);

  const previewStyle = {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: previewLines,
    overflow: "hidden",
    textOverflow: "ellipsis",
  };

  return (
    <>
      <div className="row">
        {items.map((item) => (
          <div key={item[titleKey]} className={columnsClassName}>
            <div
              className="dlab-box fly-box dlab-img-effect"
              onClick={() => setSelectedItem(item)}
              style={{ cursor: "pointer" }}
            >
              <div className="dlab-media">
                <img
                  src={item[imageKey]}
                  alt={item[titleKey]}
                  style={{ height: imageHeight }}
                />
              </div>
              <div className="dlab-info p-a20 p-t40 border-1">
                <h5 className="dlab-title m-tb0">
                  <span>{item[titleKey]}</span>
                </h5>
                {item[subtitleKey] && (
                  <span style={{ color: "#cc9f5a", fontWeight: "bold" }}>
                    {item[subtitleKey]}
                  </span>
                )}
                <p
                  className="m-t10 m-b0"
                  style={previewStyle}
                  dangerouslySetInnerHTML={{ __html: item[contentKey] }}
                ></p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            zIndex: 1000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "auto",
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            style={{
              backgroundColor: "#fff",
              margin: "5% auto",
              padding: "30px",
              borderRadius: "8px",
              width: "80%",
              maxWidth: "1000px",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              textAlign: "center",
              color: "#333",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              style={{
                position: "absolute",
                top: "10px",
                right: "15px",
                background: "none",
                border: "none",
                fontSize: "2rem",
                cursor: "pointer",
                color: "#555",
              }}
              onClick={() => setSelectedItem(null)}
            >
              &times;
            </button>

            <img
              src={selectedItem[imageKey]}
              alt={selectedItem[titleKey]}
              style={{
                width: "50%",
                height: "auto",
                borderRadius: "6px",
                marginBottom: "20px",
              }}
            />
            <h2>{selectedItem[titleKey]}</h2>
            {selectedItem[subtitleKey] && (
              <h4 style={{ color: "#cc9f5a", fontWeight: "bold" }}>
                {selectedItem[subtitleKey]}
              </h4>
            )}
            <p
              dangerouslySetInnerHTML={{ __html: selectedItem[contentKey] }}
            ></p>
          </div>
        </div>
      )}
    </>
  );
}

export default ModalCardGrid;
