
import React from "react";

import { download } from "../assets";
import { downloadImage } from "../utils";

const Card = ({ _id, name, prompt, photo }) => {
  return (
    <div className="relative group rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-lg hover:shadow-2xl transition-all duration-300">
      
      {/* Inner Card */}
      <div className="bg-white rounded-2xl overflow-hidden">
        
        {/* Image */}
        <div className="relative">
          <img
            src={photo}
            alt={prompt}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/60 flex flex-col justify-between p-4">
            
            {/* Prompt */}
            <p className="text-white text-sm leading-relaxed overflow-y-auto">
              {prompt}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between mt-4">
              
              {/* User */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-400 to-purple-600 flex items-center justify-center text-white font-bold uppercase">
                  {name?.[0] || "A"}
                </div>
                <span className="text-white text-sm font-medium">
                  {name || "Anonymous"}
                </span>
              </div>

              {/* Download */}
              <button
                type="button"
                onClick={() => downloadImage(_id, photo)}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
                title="Download image"
              >
                <img
                  src={download}
                  alt="download"
                  className="w-5 h-5 object-contain invert"
                />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Card;
