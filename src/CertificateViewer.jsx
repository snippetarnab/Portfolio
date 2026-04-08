import  { useState } from "react";

const CertificateViewer = ({ title, pdfUrl, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Clickable Wrapper */}
      <div onClick={() => setOpen(true)} className="cursor-pointer group">
        {children}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col"
          onClick={() => setOpen(false)} // click outside close
        >
          {/* Prevent closing when clicking inside */}
          <div
            className="flex flex-col h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar (Drive style) */}
            <div className="flex justify-between items-center px-4 py-2 bg-black/70 text-white backdrop-blur">
              <h3 className="text-sm md:text-base font-medium truncate">
                {title}
              </h3>

              <div className="flex items-center gap-2">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-xs md:btn-sm btn-ghost text-white"
                >
                  Open
                </a>

                <button
                  className="btn btn-xs md:btn-sm btn-circle btn-ghost text-white"
                  onClick={() => setOpen(false)}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Viewer Area (CENTERED LIKE DRIVE) */}
            <div className="flex-1 flex items-center justify-center p-4 md:p-8">
              
              {/* Document Container */}
              <div className="w-full max-w-5xl h-[85vh] bg-white rounded-lg shadow-2xl overflow-hidden">
                <iframe
                  src={pdfUrl}
                  title="Certificate"
                  className="w-full h-full border-none"
                />
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CertificateViewer;
