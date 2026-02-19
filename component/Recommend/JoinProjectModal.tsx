"use client";
import React, { useState } from "react";

type JoinProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  projectOwner: string;
  onSubmit: (message: string) => void;
};

export default function JoinProjectModal({
  isOpen,
  onClose,
  projectName,
  projectOwner,
  onSubmit,
}: JoinProjectModalProps) {
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">

      {/* ---- Modal Container ---- */}
      <div className="w-full max-w-5xl h-[75vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col">

        {/* ---- Header ---- */}
        <div className="px-8 py-5 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Join Project Request
            </h2>
            <p className="text-sm text-gray-700 mt-1">
              Request access to collaborate on this project
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-700 hover:text-gray-800 text-xl font-semibold"
          >
            ✕
          </button>
        </div>

        {/* ---- Content ---- */}
        <div className="flex-1 overflow-y-auto px-10 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* ---- Left Info Panel ---- */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800">
              Project Details
            </h3>

            <div className="mt-4 space-y-3 text-sm">
              <div>
                <p className="text-gray-700">Project</p>
                <p className="font-medium">{projectName}</p>
              </div>

              <div>
                <p className="text-gray-700">Project Owner</p>
                <p className="font-medium">{projectOwner}</p>
              </div>

              <div>
                <p className="text-gray-700">Access Type</p>
                <p className="font-medium text-green-600">Public Project</p>
              </div>

              <div>
                <p className="text-gray-700">Status</p>
                <p className="font-medium text-yellow-600">Approval Required</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
              Your request will be sent to the project creator.  
              Once approved, you will get full access to tasks, chat, files, and collaboration tools.
            </div>
          </div>

          {/* ---- Right Form Panel ---- */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Request Message
            </h3>
            <p className="text-sm text-gray-800 mb-4">
              Tell the project owner why you want to join and how you can contribute
            </p>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi, I’d love to join this project because I can contribute in frontend/backend using my skills in React, AI, UI/UX..."
              className="w-full h-[200px] p-4 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* ---- Buttons ---- */}
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  onSubmit(message);
                  setMessage("");
                  onClose();
                }}
                className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>

        {/* ---- Footer ---- */}
        <div className="px-8 py-4 border-t border-gray-200 text-sm text-gray-800 text-center">
          Join request will be reviewed by the project owner
        </div>
      </div>
    </div>
  );
}
