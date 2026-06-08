"use client";

import { useEffect, useRef, useState } from "react";

export default function HomePage() {
  const [imageUrl, setImageUrl] = useState("");
  const [loggedEmail, setLoggedEmail] = useState("");
  const [result, setResult] = useState<any>(null);

  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const email = localStorage.getItem("email");

    if (email) {
      setLoggedEmail(email);
    }
  }, []);

  const detectFace = async () => {
    try {
      const response = await fetch("/api/detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ imageUrl }),
      });

      const data = await response.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      setResult(data);
    } catch (error) {
      console.log(error);
      alert("Detection Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    window.location.href = "/login";
  };

  const face = result?.faces?.[0]?.face_rectangle;

  const getBoxStyle = () => {
    if (!face || !imageRef.current) return {};

    const img = imageRef.current;

    const scaleX = img.width / img.naturalWidth;
    const scaleY = img.height / img.naturalHeight;

    return {
      top: face.top * scaleY,
      left: face.left * scaleX,
      width: face.width * scaleX,
      height: face.height * scaleY,
    };
  };

  const boxStyle = getBoxStyle();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}

      <div className="bg-white shadow border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <h1 className="text-4xl font-bold text-black">
            Face Detection App
          </h1>

          <div className="flex items-center gap-4">
            <div className="bg-purple-600 text-white px-6 py-2 rounded">
              {loggedEmail}
            </div>

            <div className="bg-pink-500 text-white px-5 py-2 rounded">
              Entries: {result?.faces?.length || 0}
            </div>

            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Card */}

      <div className="flex justify-center mt-8 px-4">
        <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-7xl">
          {/* URL Row */}

          <div className="flex gap-4 mb-8">
            <input
              type="text"
              placeholder="Paste Image URL Here..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="flex-1 border border-gray-300 rounded px-4 py-3 text-black text-lg"
            />

            <button
              onClick={detectFace}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded font-semibold"
            >
              Detect Face
            </button>
          </div>

          {/* Content Area */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Image */}

            <div className="lg:col-span-2 flex justify-center">
              {imageUrl ? (
                <div className="relative">
                  <img
                    ref={imageRef}
                    src={imageUrl}
                    alt="Face"
                    className="max-h-[650px] rounded shadow"
                  />

                  {face && (
                    <div
                      className="absolute border-[4px] border-yellow-500"
                      style={{
                        top: `${boxStyle.top}px`,
                        left: `${boxStyle.left}px`,
                        width: `${boxStyle.width}px`,
                        height: `${boxStyle.height}px`,
                      }}
                    />
                  )}
                </div>
              ) : (
                <div className="w-[500px] h-[400px] border-2 border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400 text-lg">
                  Image Preview
                </div>
              )}
            </div>

            {/* Face Details */}

            <div className="bg-gray-50 border rounded-lg p-6">
              <h2 className="text-2xl font-bold text-black mb-6">
                Face Details
              </h2>

              {result?.faces?.length > 0 ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-blue-500">Age</p>
                    <p className="text-xl font-bold text-black">
                      {result.faces[0].attributes?.age?.value}
                    </p>
                  </div>

                  <div>
                    <p className="text-blue-500">Gender</p>
                    <p className="text-xl font-bold text-black">
                      {result.faces[0].attributes?.gender?.value}
                    </p>
                  </div>

                  <div>
                    <p className="text-blue-500">Smile</p>
                    <p className="text-xl font-bold text-black">
                      {Math.round(
                        result.faces[0].attributes?.smile?.value || 0
                      )}
                      %
                    </p>
                  </div>

                  <div>
                    <p className="text-blue-500">Left Eye</p>
                    <p className="text-xl font-bold text-black">
                      {result.faces[0].attributes?.eyestatus
                        ?.left_eye_status?.no_glass_eye_open > 50
                        ? "Open"
                        : "Closed"}
                    </p>
                  </div>

                  <div>
                    <p className="text-blue-500">Right Eye</p>
                    <p className="text-xl font-bold text-black">
                      {result.faces[0].attributes?.eyestatus
                        ?.right_eye_status?.no_glass_eye_open > 50
                        ? "Open"
                        : "Closed"}
                    </p>
                  </div>

                  <div>
                    <p className="text-blue-500">Head Pose</p>
                    <p className="text-xl font-bold text-black">
                      Yaw:{" "}
                      {Math.round(
                        result.faces[0].attributes?.headpose?.yaw_angle || 0
                      )}
                      °
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-gray-400">
                  Detect a face to view details
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}